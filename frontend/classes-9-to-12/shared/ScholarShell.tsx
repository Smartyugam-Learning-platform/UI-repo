import { ScholarLinks, ScholarModes, modesFor, sectionFor } from "./Navigation";
import { startTransition, useEffect, useState, type ReactNode } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { gradeName, scholarPages as pages } from "../../src/data/catalog";
import { useStore, useLocal } from "../../src/store/local";
import { Brand, I, Modal, Toggle } from "../../src/components/ui";
export const symbols: Record<string, string> = {
  home: "house",
  subjects: "collection",
  lesson: "journal-text",
  tutor: "stars",
  voice: "mic",
  results: "bar-chart",
  comic: "layout-split",
  lab: "lightbulb",
  videos: "film",
  practice: "pencil",
  missions: "flag",
  achievements: "award",
  notes: "journal-bookmark",
  neet: "journal-medical",
  curriculum: "collection",
  questions: "question-circle",
  exams: "calendar-event",
  exam: "stopwatch",
  analytics: "bar-chart-line",
  revision: "layers",
  planner: "calendar3",
};
const bottom = ["home", "subjects", "practice", "tutor"];
const sections: [string, string[], number][] = [
  [
    "Study",
    [
      "home",
      "subjects",
      "tutor",
      "planner",
      "curriculum",
      "lesson",
      "comic",
      "videos",
    ],
    4,
  ],
  ["Practice", ["practice", "questions", "exams", "neet", "lab"], 4],
  [
    "Review",
    ["revision", "notes", "analytics", "missions", "achievements", "results"],
    3,
  ],
];
const guide: Record<string, string> = {
  lesson: "Read, bookmark and complete a lesson.",
  comic: "Explore an illustrated chapter.",
  videos: "Watch a visual explanation.",
  achievements: "Review learning milestones.",
  subjects: "Browse your subjects and open a chapter.",
  notes: "Review and edit your lesson notes.",
  neet: "Study science by topic and review your practice results.",
  lab: "Run an experiment and see what changes when you adjust a setting.",
  missions: "Follow your daily checklist of learning activities.",
  home: "Pick up where you left off and check today’s plan.",
  practice: "Try questions with hints and instant feedback.",
  tutor: "Ask about your lesson by typing or using your voice.",
  planner: "Schedule study tasks by date, subject and priority.",
  curriculum: "Pick a subject and chapter to study.",
  questions:
    "Browse practice questions by subject and save questions for review.",
  exams: "Take a timed mock test or review your exam history.",
  exam: "Take or resume a timed mock exam and flag tricky questions.",
  results: "Review your marks and explanations for each answer.",
  analytics: "Check assessment results and subject coverage.",
  revision: "Revise with flashcards and revisit recommended topics.",
};
export function ScholarShell({
  p,
  features,
  children,
}: {
  p: string;
  features: string[];
  children: ReactNode;
}) {
  const { profile, values, set, logout } = useStore(),
    [news, N] = useState(false),
    [read, Read] = useLocal<string[]>("notificationsRead." + profile.id, []),
    [menu, M] = useState(false),
    [moreOnly, setMoreOnly] = useState(false),
    [prefs, P] = useState(false),
    [search, Q] = useState(""),
    [compact, K] = useLocal("compactNav", false),
    go = useNavigate(),
    loc = useLocation(),
    { classId } = useParams();
  const current = sectionFor(p),
    active = current?.key ?? p,
    base = "/scholar/" + classId + "/";
  function leave() {
    startTransition(() => {
      logout();
      go("/", { replace: true });
    });
  }
  useEffect(() => {
    M(false);
    Q("");
    P(false);
  }, [loc.pathname]);
  function openTools() {
    setMoreOnly(false);
    M(true);
  }
  function closeMenu() {
    M(false);
    Q("");
  }
  const navigation = sections.map(([label, tools]) => ({
    label,
    tools: tools.filter((key) => features.includes(key)),
  }));
  const groups = navigation
    .map(({ label, tools }) => ({
      label,
      tools: tools.filter((k) =>
        [label, pages[k], guide[k]]
          .join(" ")
          .toLowerCase()
          .includes(search.trim().toLowerCase()),
      ),
    }))
    .filter((group) => group.tools.length);
  const nav = (items: [string, string][], described = false) =>
    items.map(([k, title]) => (
      <Link
        aria-current={k === (described ? p : active) ? "page" : undefined}
        className={k === (described ? p : active) ? "current" : ""}
        data-tool={k}
        key={k}
        to={base + k}
        title={described ? undefined : title}
        aria-label={title}
        aria-describedby={described ? "guide-" + k : undefined}
        onClick={described ? closeMenu : undefined}
      >
        <I n={symbols[k] || "circle"} />
        <span>
          {title}
          {described && <small id={"guide-" + k}>{guide[k]}</small>}
        </span>
      </Link>
    ));
  const updates = [
    { id: "intro", text: "Your study space is ready.", path: "home" },
    { id: "lesson", text: "Browse your subjects.", path: "subjects" },
  ];
  return (
    <div
      className={"shell scholar academic" + (compact ? " compact" : "")}
      data-screen={p}
    >
      <aside className="sidebar" id="workspace-sidebar">
        <Brand />
        <nav aria-label="Workspace">
          <ScholarLinks page={p} base={base} features={features} />
        </nav>
        <button onClick={leave} aria-label="Sign out">
          <I n="box-arrow-left" />
          Sign out
        </button>
      </aside>
      <div className="workspace">
        <header className="appbar">
          <div className="row">
            <button
              className="icon"
              aria-label="Open navigation"
              onClick={openTools}
            >
              <I n="list" />
            </button>
            <button
              className="icon sidebar-toggle"
              aria-label={compact ? "Expand sidebar" : "Collapse sidebar"}
              aria-expanded={!compact}
              aria-controls="workspace-sidebar"
              onClick={() => K(!compact)}
            >
              <I n={compact ? "layout-sidebar-inset" : "layout-sidebar"} />
            </button>
            <span className="workspace-name">
              {gradeName(profile.grade)}{" "}
              <span className="sch-board">{profile.board}</span>
            </span>
          </div>
          <div className="row">
            <button className="guide-trigger" onClick={openTools}>
              <I n="search" /> Search tools
            </button>
            <button
              className="icon notice-control"
              aria-label="Notifications"
              onClick={() => N(true)}
            >
              <I n="bell" />
              {updates.some((x) => !read.includes(x.id)) && <b />}
            </button>
            <button
              className="icon"
              aria-label="Workspace preferences"
              onClick={() => P(true)}
            >
              <I n="gear" />
            </button>
            <button
              className="profile-button"
              aria-label={"Profile and settings, " + profile.name}
              onClick={() => P(true)}
            >
              <span className="avatar scholar">{profile.name[0]}</span>
              <span>
                {profile.name}
                <small>{gradeName(profile.grade)}</small>
              </span>
            </button>
          </div>
        </header>
        <main id="main" className="workspace-main" key={profile.id + p}>
          <ScholarModes page={p} base={base} features={features} />
          {p !== "home" && !modesFor(p, features) && (
            <div className="page-guide">
              <div className="crumb">
                <Link to={base + "home"}>Home</Link>
                {current && current.key !== p && (
                  <>
                    <I n="chevron-right" />
                    <Link to={base + current.key}>{current.title}</Link>
                  </>
                )}
                <I n="chevron-right" />
                {pages[p]}
              </div>
            </div>
          )}
          {children}
          <footer className="sample-label">
            Progress saved in this browser
          </footer>
        </main>
      </div>
      <nav className="bottom-nav" aria-label="Mobile navigation">
        {nav([
          ["home", "Home"],
          ["subjects", "Subjects"],
          ["practice", "Practice"],
          ["tutor", "AI Tutor"],
        ])}
        <button
          className={bottom.includes(active) ? undefined : "current"}
          onClick={() => {
            setMoreOnly(true);
            M(true);
          }}
        >
          <I n="grid" />
          <span>More</span>
        </button>
      </nav>
      {news && (
        <Modal title="Notifications" close={() => N(false)}>
          {updates.map((n) => (
            <button
              className="record"
              key={n.id}
              onClick={() => {
                Read([...new Set([...read, n.id])]);
                N(false);
                go(base + n.path);
              }}
            >
              <span>{n.text}</span>
              <small>{read.includes(n.id) ? "Read" : "Unread"}</small>
            </button>
          ))}
          <button
            className="text-button"
            onClick={() => Read(updates.map((n) => n.id))}
          >
            Mark all as read
          </button>
        </Modal>
      )}
      {menu && (
        <Modal
          close={closeMenu}
          title={moreOnly ? "More study tools" : "Study menu"}
        >
          <div className="tool-guide">
            <label>
              What would you like to do?
              <input
                autoFocus={window.matchMedia("(min-width:921px)").matches}
                type="search"
                value={search}
                onChange={(e) => Q(e.target.value)}
                placeholder="Search by name or goal"
              />
            </label>
            <nav aria-label="All tools">
              {!search.trim() ? (
                <div className="drawer-links sc-drawer">
                  <ScholarLinks
                    page={p}
                    base={base}
                    features={
                      moreOnly
                        ? features.filter((key) => !bottom.includes(key))
                        : features
                    }
                    onClose={closeMenu}
                  />
                </div>
              ) : (
                groups.map(({ label, tools }) => (
                  <section key={label}>
                    <h3>{label}</h3>
                    <div className="drawer-links">
                      {nav(
                        tools.map((k) => [k, pages[k]]),
                        true,
                      )}
                    </div>
                  </section>
                ))
              )}
            </nav>
            {!groups.length && (
              <p role="status">
                No matches.{" "}
                <button className="text-button" onClick={() => Q("")}>
                  Show all tools
                </button>
              </p>
            )}
          </div>
          <button className="btn secondary" onClick={leave}>
            Sign out
          </button>
        </Modal>
      )}
      {prefs && (
        <Modal close={() => P(false)} title="Workspace preferences">
          <Toggle
            label="Reduced motion"
            checked={!!values.reducedMotion}
            change={(v) => set("reducedMotion", v)}
          />
          <Toggle
            label="Compact desktop navigation"
            checked={compact}
            change={K}
          />
          <button className="btn secondary" onClick={leave}>
            Sign out
          </button>
        </Modal>
      )}
    </div>
  );
}
