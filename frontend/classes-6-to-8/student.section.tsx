import type { StudentSection } from "../src/section";
import { startTransition } from "react";
import { useNavigate } from "react-router-dom";
import { useSession } from "../src/store/local";
import { Studio, titles } from "./shared/Studio";

export default {
  world: "discovery",
  titles,
  Frame: function DiscoveryFrame({ page, children }) {
    const navigate = useNavigate();
    const { logout } = useSession();
    return (
      <Studio
        page={page}
        onExit={() =>
          startTransition(() => {
            logout();
            navigate("/", { replace: true });
          })
        }
      >
        {children}
      </Studio>
    );
  },
} satisfies StudentSection;
