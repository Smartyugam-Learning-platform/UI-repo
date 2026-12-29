import type { ComponentType } from "react";
import type { StudentSection } from "./section";
import { useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
  useParams,
} from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { Provider, useSession } from "./store/local";
import { homeFor } from "./services/auth";
import { Landing } from "./features/Landing";
import { Onboarding } from "./features/Public";
import { studentRoutes } from "./features/students/routes";
import "./styles/base.css";
import "./styles/public.css";
import "./styles/workspace.css";
import "./styles/themes.css";
import "./styles/dashboards.css";
import "./styles/landing.css";

const sections = Object.values(
  import.meta.glob<StudentSection>("../*/student.section.tsx", {
    eager: true,
    import: "default",
  }),
);
const AdminPage = Object.values(
  import.meta.glob<ComponentType>("../*/admin.section.tsx", {
    eager: true,
    import: "default",
  }),
)[0];

function Workspace() {
  const { classId, page = "home" } = useParams();
  const { pathname, search, hash } = useLocation();
  const { profile } = useSession();
  if (!profile) return <Navigate to="/signin" replace />;
  const entry = studentRoutes.find((r) => r.config.grade === profile.grade);
  if (!entry) return <Navigate to="/signin" replace />;
  if (
    pathname.split("/")[1] !== entry.config.world ||
    !Object.hasOwn(entry.pages, page) ||
    (classId && classId !== entry.config.id)
  )
    return <Navigate to={homeFor(profile)} replace />;
  if (!classId)
    return (
      <Navigate
        replace
        to={
          "/" +
          entry.config.world +
          "/" +
          entry.config.id +
          "/" +
          page +
          search +
          hash
        }
      />
    );
  const Page = entry.pages[page];
  const Frame = sections.find(
    (section) => section.world === profile.world,
  )?.Frame;
  if (!Frame) return <Navigate to="/signin" replace />;
  return (
    <Frame
      key={profile.id + profile.grade + profile.board}
      page={page}
      features={entry.config.features}
    >
      <Page />
    </Frame>
  );
}

function App() {
  const { profile, values } = useSession();
  const { pathname, hash } = useLocation();
  const home = profile
    ? homeFor(profile)
    : sections.length
      ? "/"
      : "/admin/home";
  useEffect(() => {
    const page = pathname.split("/").at(-1) || "";
    let title = "Sign up";
    if (pathname === "/") title = "LearnPlay AI";
    else if (page === "signin") title = "Sign in";
    else if (pathname.startsWith("/admin/")) title = "Admin console";
    else {
      const section = sections.find(
        (item) => item.world === pathname.split("/")[1],
      );
      if (section) title = section.titles[page] ?? "LearnPlay AI";
    }
    document.title = title + " · Smartyugam";
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
    window.speechSynthesis?.cancel();
  }, [pathname, hash]);
  return (
    <MotionConfig reducedMotion={values.reducedMotion ? "always" : "user"}>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Routes>
        {AdminPage && <Route path="/admin/:page" element={<AdminPage />} />}
        {sections.length > 0 && (
          <>
            <Route
              path="/"
              element={profile ? <Navigate to={home} replace /> : <Landing />}
            />
            <Route path="/signin" element={<Onboarding sign />} />
            <Route path="/register" element={<Onboarding />} />
            <Route path="/onboarding/:step" element={<Onboarding />} />
            <Route path="/login" element={<Navigate to="/signin" replace />} />
            <Route
              path="/signup"
              element={<Navigate to="/register" replace />}
            />
            {sections.flatMap(({ world }) => [
              <Route
                key={world}
                path={"/" + world + "/:classId/:page"}
                element={<Workspace />}
              />,
              <Route
                key={world + "-short"}
                path={"/" + world + "/:page"}
                element={<Workspace />}
              />,
            ])}
          </>
        )}
        <Route path="*" element={<Navigate to={home} replace />} />
      </Routes>
    </MotionConfig>
  );
}
createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <Provider>
      <App />
    </Provider>
  </BrowserRouter>,
);
