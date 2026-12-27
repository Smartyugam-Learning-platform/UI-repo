import { Studio, titles } from "../classes-6-to-8/shared/Studio";
import { startTransition, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useParams,
} from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { Provider, useSession } from "./store/local";
import { pages, scholarPages } from "./data/catalog";
import { homeFor } from "./services/auth";
import { Landing } from "./features/Landing";
import { Onboarding } from "./features/Public";
import { studentRoutes } from "./features/students/routes";
import { Shell } from "./components/Shell";
import "./styles/base.css";
import "./styles/public.css";
import "./styles/workspace.css";
import "./styles/themes.css";
import "./styles/dashboards.css";
import "./styles/landing.css";
import "../classes-9-to-12/shared/academic.css";
import "../classes-9-to-12/shared/scholar.css";
import {
  ScholarCatalogue,
  ScholarContent,
} from "../classes-9-to-12/shared/Catalogue";
import { ScholarShell } from "../classes-9-to-12/shared/ScholarShell";

function Workspace() {
  const { classId, page = "home" } = useParams();
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();
  const { profile, logout } = useSession();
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
  if (profile.world === "scholar")
    return (
      <ScholarCatalogue key={profile.id + profile.grade + profile.board}>
        <ScholarShell p={page} features={entry.config.features}>
          <ScholarContent page={page}>
            <Page />
          </ScholarContent>
        </ScholarShell>
      </ScholarCatalogue>
    );
  if (profile.world === "discovery")
    return (
      <Studio
        key={profile.id + profile.grade + profile.board}
        page={page}
        onExit={() =>
          startTransition(() => {
            logout();
            navigate("/", { replace: true });
          })
        }
      >
        <Page />
      </Studio>
    );
  return (
    <Shell key={profile.id} w={profile.world} p={page}>
      <Page />
    </Shell>
  );
}

function App() {
  const { profile, values } = useSession();
  const { pathname, hash } = useLocation();
  const home = profile ? homeFor(profile) : "/";
  useEffect(() => {
    const page = pathname.split("/").at(-1) || "";
    let title = "Sign up";
    if (pathname === "/") title = "LearnPlay AI";
    else if (page === "signin") title = "Sign in";
    else if (pathname.startsWith("/scholar/"))
      title = scholarPages[page] ?? "Scholar OS";
    else if (pathname.startsWith("/discovery/"))
      title = titles[page] ?? "Discovery Studio";
    else if (Object.hasOwn(pages.explorers, page))
      title = pages.explorers[page];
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
        <Route
          path="/"
          element={profile ? <Navigate to={home} replace /> : <Landing />}
        />
        <Route path="/signin" element={<Onboarding sign />} />
        <Route path="/register" element={<Onboarding />} />
        <Route path="/onboarding/:step" element={<Onboarding />} />
        <Route path="/login" element={<Navigate to="/signin" replace />} />
        <Route path="/signup" element={<Navigate to="/register" replace />} />
        <Route path="/scholar/:classId/:page" element={<Workspace />} />
        <Route path="/scholar/:page" element={<Workspace />} />
        <Route path="/discovery/:classId/:page" element={<Workspace />} />
        <Route path="/discovery/:page" element={<Workspace />} />
        <Route path="/explorers/:classId/:page" element={<Workspace />} />
        <Route path="/explorers/:page" element={<Workspace />} />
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
