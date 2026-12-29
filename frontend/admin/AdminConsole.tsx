import { useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { Brand, I, Modal } from "../src/components/ui";
import { pages } from "./data/catalog";
import { Admin } from "./features/Admin";
import "./features/admin/admin.css";

const menu = [
  ["home", "grid", "Home"],
  ["library", "book", "Library"],
  ["upload", "cloud-arrow-up", "Upload"],
  ["approvals", "check2-square", "Approvals"],
  ["repository", "folder2-open"],
  ["curriculum", "diagram-3"],
  ["versions", "clock-history"],
  ["users", "people"],
  ["moderation", "flag"],
  ["subscription", "credit-card"],
  ["analytics", "bar-chart"],
  ["audit", "list-check"],
  ["settings", "gear"],
];

export default function AdminConsole() {
  const { page = "home" } = useParams();
  const [more, showMore] = useState(false);
  if (!Object.hasOwn(pages.admin, page))
    return <Navigate to="/admin/home" replace />;
  function links(mobile = false) {
    return menu.slice(0, mobile ? 4 : menu.length).map(([key, icon, short]) => (
      <Link
        to={"/admin/" + key}
        key={key}
        onClick={() => showMore(false)}
        className={key === page ? "current" : ""}
        aria-current={key === page ? "page" : undefined}
      >
        <I n={icon} />
        <span>{mobile ? short : pages.admin[key]}</span>
      </Link>
    ));
  }
  return (
    <div className="shell admin">
      <aside className="sidebar">
        <Brand />
        <nav aria-label="Admin console">{links()}</nav>
      </aside>
      <div className="workspace">
        <header className="appbar">
          <span className="workspace-name">Admin console</span>
          <div className="row">
            <small>Local demo</small>
            <Link className="icon" to="/admin/settings" aria-label="Settings">
              <I n="gear" />
            </Link>
          </div>
        </header>
        <main className="workspace-main" id="main" key={page}>
          <Admin p={page} />
        </main>
      </div>
      <nav className="bottom-nav" aria-label="Mobile admin console">
        {links(true)}
        <button type="button" onClick={() => showMore(true)}>
          <I n="grid" />
          <span>More</span>
        </button>
      </nav>
      {more && (
        <Modal title="Admin console" close={() => showMore(false)}>
          <nav className="drawer-links">{links()}</nav>
        </Modal>
      )}
    </div>
  );
}
