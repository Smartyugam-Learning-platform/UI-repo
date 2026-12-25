import {
  Suspense,
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import {
  Link,
  useLocation,
  useNavigate,
  useSearchParams,
} from "react-router-dom";
import { I, Brand } from "../../src/components/ui";
import { Momo, type Mood } from "../../src/art/Momo";
import { useStore, useMine } from "../../src/store/local";
import { useCatalogue, type Lesson, type Subject } from "./catalogue";
import { Landscape } from "./Art";
import "./studio.css";
import "./activities.css";

export const titles: Record<string, string> = {
  home: "Home",
  subjects: "Subjects",
  syllabus: "Chapters",
  lesson: "Lesson",
  tutor: "Ask Momo",
  voice: "Voice learning",
  comic: "Illustrated lesson",
  lab: "Visual lab",
  videos: "Video library",
  practice: "Practice",
  results: "Results",
  missions: "Daily goals",
  achievements: "Achievements",
  progress: "Progress",
};
const icons: Record<string, string> = {
  home: "house-door",
  subjects: "book",
  tutor: "chat-dots",
  lab: "flask",
  practice: "pencil-square",
  missions: "bullseye",
  achievements: "trophy",
  progress: "bar-chart-line",
};
const groups = [
  ["Learn", "home", "subjects", "tutor"],
  ["Explore", "lab", "practice"],
  ["My activity", "missions", "progress", "achievements"],
];
const primary = ["home", "subjects", "tutor", "lab", "practice"];
type Goal = "lesson" | "practice" | "lab" | "comic";
export type Score = {
  id: string;
  date: string;
  subject: string;
  seconds: number;
  items: {
    q: string;
    why: string;
    chosen: string;
    correct: string;
    ok: boolean;
  }[];
};
export type Checkpoint = { position: number; furthest: number };
type RecordBook = {
  current?: string;
  focus?: string;
  mini?: boolean;
  done: string[];
  saved: string[];
  revision: string[];
  notes: Record<string, string>;
  days: Record<string, Goal[]>;
  labs: string[];
  read: string[];
  spreads: Record<string, number>;
  history: Score[];
  chats: Record<string, { q: string; a: string }[]>;
  auto?: boolean;
  query?: string;
  filter?: string;
  checkpoints: Record<string, Checkpoint>;
  visited: string[];
};
const empty: RecordBook = {
  done: [],
  saved: [],
  revision: [],
  notes: {},
  days: {},
  labs: [],
  read: [],
  spreads: {},
  history: [],
  chats: {},
  checkpoints: {},
  visited: [],
};
export function day(d = new Date()) {
  return [d.getFullYear(), d.getMonth() + 1, d.getDate()].join("-");
}
export function include(a: string[], id: string) {
  return a.includes(id) ? a : [...a, id];
}
export function toggle(a: string[], id: string) {
  return a.includes(id) ? a.filter((x) => x !== id) : [...a, id];
}
export function count(s: Subject, done: string[]) {
  return s.lessons.filter((l) => done.includes(l.id)).length;
}
function useModel(list: Subject[]) {
  const { profile } = useStore();
  const [book, save] = useMine<RecordBook>(
    "studio." + profile.grade + "." + profile.board,
    empty,
  );
  const [date, changeDate] = useState(() => day());
  useEffect(() => {
    const timer = window.setInterval(() => changeDate(day()), 15000);
    return () => window.clearInterval(timer);
  }, []);
  const goals = book.days[date] ?? [];
  function update(changes: Partial<RecordBook>, goal?: Goal) {
    const next = { ...book, ...changes };
    if (goal)
      next.days = {
        ...book.days,
        [day()]: include(book.days[day()] ?? [], goal) as Goal[],
      };
    save(next);
  }
  const go = useNavigate(),
    [params] = useSearchParams();
  const path = (page: string) =>
    "/discovery/class-0" + profile.grade + "/" + page;
  const all = list.flatMap((s) => s.lessons);
  const find = (id?: string | null) => all.find((l) => l.id === id);
  const owner = (l: Lesson) => list.find((s) => s.lessons.includes(l))!;
  const current = find(book.current);
  const incomplete = (l: Lesson) => !book.done.includes(l.id);
  const course = current ? owner(current).lessons : [];
  const next = current
    ? (course.slice(course.indexOf(current)).find(incomplete) ??
      course.find(incomplete) ??
      all.find(incomplete))
    : all.find(incomplete);
  const requested = find(params.get("lesson"));
  const subject =
    (requested ? owner(requested) : undefined) ??
    list.find((s) => s.id === params.get("subject")) ??
    list.find((s) => s.id === book.focus) ??
    (current
      ? owner(current)
      : (list.find((s) => s.lessons.length) ?? list[0]));
  const lesson =
    requested ??
    (current && subject?.lessons.includes(current)
      ? current
      : subject?.lessons[0]);
  const url = (p: string, l?: Lesson, s?: Subject) =>
    path(p) +
    (l
      ? "?lesson=" + encodeURIComponent(l.id)
      : s
        ? "?subject=" + encodeURIComponent(s.id)
        : "");
  function open(l: Lesson, p = "lesson") {
    update({ current: l.id, focus: owner(l).id });
    go(url(p, l));
  }
  function browse(s: Subject) {
    update({ focus: s.id });
    go(url("syllabus", undefined, s));
  }
  const startLabel =
    !current && !book.done.length
      ? "Start learning"
      : !next
        ? "Review lessons"
        : next === current
          ? "Continue learning"
          : "Start next lesson";
  function start() {
    if ((!current && !book.done.length) || !next) go(path("subjects"));
    else open(next);
  }
  return {
    profile,
    book,
    update,
    list,
    subject,
    lesson,
    path,
    url,
    go,
    open,
    browse,
    all,
    owner,
    find,
    current,
    next,
    startLabel,
    start,
    goals,
    params,
  };
}
const Context = createContext<ReturnType<typeof useModel> | null>(null);
export function useStudio() {
  return useContext(Context)!;
}

export function Studio({
  children,
  page,
  onExit,
}: {
  children: ReactNode;
  page: string;
  onExit: () => void;
}) {
  const { list, error, retry } = useCatalogue();
  const model = useModel(list ?? []);
  const { profile, path, params, find, subject, lesson } = model;
  const { pathname, search } = useLocation();
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    if (!menu) return;
    const close = () => setMenu(false);
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
        document.querySelector<HTMLButtonElement>(".ds-dock button")?.focus();
      }
    };
    document.querySelector<HTMLAnchorElement>(".ds-shade a")?.focus();
    window.addEventListener("keydown", escape);
    window.addEventListener("resize", close);
    return () => {
      window.removeEventListener("keydown", escape);
      window.removeEventListener("resize", close);
    };
  }, [menu]);
  const active = page === "voice" ? "tutor" : page === "videos" ? "lab" : page;
  const activity = ["tutor", "lab", "practice"].includes(active);
  const nav = (key: string, compact = false) => (
    <Link
      key={key}
      aria-label={titles[key]}
      to={
        ["tutor", "lab", "practice"].includes(key)
          ? model.url(key, lesson)
          : path(key)
      }
      onClick={() => setMenu(false)}
      aria-current={
        key === active ||
        (key === "subjects" &&
          ["syllabus", "lesson", "comic"].includes(page)) ||
        (key === "practice" && page === "results")
          ? "page"
          : undefined
      }
    >
      <I n={icons[key]} />
      {compact && key === "lab"
        ? "Lab"
        : compact && key === "tutor"
          ? "Momo"
          : titles[key]}
    </Link>
  );
  useEffect(() => {
    window.scrollTo(0, 0);
    document.getElementById("main")?.focus({ preventScroll: true });
  }, [pathname, search]);
  const missing =
    (params.has("lesson") && !find(params.get("lesson"))) ||
    (params.has("subject") && subject?.id !== params.get("subject"));
  const needsLesson = ["lesson", "comic", "tutor", "voice"].includes(page);
  return (
    <Context.Provider value={model}>
      <div className="ds" data-activity={activity ? active : undefined}>
        <aside className="ds-rail">
          <Brand />
          <nav aria-label="Discovery Studio">
            {groups.map(([label, ...keys]) => (
              <div key={label}>
                <small>{label}</small>
                {keys.map((key) => nav(key))}
              </div>
            ))}
          </nav>
          <button className="ds-logout" onClick={onExit}>
            <I n="box-arrow-left" />
            Sign out
          </button>
        </aside>
        <div className="ds-stage" inert={menu}>
          <header className="ds-bar">
            <strong>
              <I n="compass-fill" /> Discovery Studio
            </strong>
            <div>
              <span>Class {profile.grade}</span>
              <span>{profile.board}</span>
              <b title={profile.name}>{profile.name.charAt(0).toUpperCase()}</b>
            </div>
          </header>
          <main id="main" tabIndex={-1} className="ds-stack">
            {error && list && (
              <div className="ds-between" role="alert">
                Showing the last available subjects.{" "}
                <button className="ds-link" onClick={retry}>
                  Retry refresh
                </button>
              </div>
            )}
            {error && !list ? (
              <div className="ds-card ds-stack" role="alert">
                We couldn’t load your subjects.{" "}
                <button className="ds-btn" onClick={retry}>
                  Retry
                </button>
              </div>
            ) : !list ? (
              <p role="status">Loading subjects…</p>
            ) : !list.length ? (
              <section className="ds-card">
                <h1>Your subjects</h1>
                <p>
                  No subjects have been published for Class {profile.grade} on{" "}
                  {profile.board} yet.
                </p>
              </section>
            ) : missing || (!lesson && needsLesson) ? (
              <section className="ds-card ds-stack">
                <h1>
                  {missing
                    ? "This chapter is no longer available"
                    : "No lessons yet"}
                </h1>
                <Link className="ds-link" to={path("subjects")}>
                  Browse available subjects <I n="arrow-right" />
                </Link>
              </section>
            ) : (
              <div key={pathname + search} className="ds-stack">
                <Suspense fallback={<p role="status">Opening activity…</p>}>
                  {children}
                </Suspense>
              </div>
            )}
          </main>
        </div>
        {menu && (
          <div className="ds-shade" onClick={() => setMenu(false)}>
            <nav aria-label="More pages" onClick={(e) => e.stopPropagation()}>
              {nav("progress")}
              <Link
                to={path("progress") + "?view=saved"}
                onClick={() => setMenu(false)}
              >
                <I n="bookmark-star" /> Saved for revision
              </Link>
              {nav("missions")}
              {nav("achievements")}
              <button onClick={onExit}>
                <I n="box-arrow-left" />
                Sign out
              </button>
            </nav>
          </div>
        )}
        <nav className="ds-dock" aria-label="Student pages">
          {primary.map((key) => nav(key, true))}
          <button aria-expanded={menu} onClick={() => setMenu(!menu)}>
            <I n={menu ? "x-lg" : "three-dots"} />
            More
          </button>
        </nav>
      </div>
    </Context.Provider>
  );
}

export function Guide({
  mood = "idle",
  children,
}: {
  mood?: Mood;
  children?: ReactNode;
}) {
  const { book, update } = useStudio();
  return (
    <div className={"ds-guide" + (book.mini ? " ds-mini" : "")}>
      {children}
      {!book.mini && <Momo variant="discovery" mood={mood} />}
      <button
        aria-label={book.mini ? "Show Momo" : "Minimise Momo"}
        title={book.mini ? "Show Momo" : "Minimise Momo"}
        onClick={() => update({ mini: !book.mini })}
      >
        <I n={book.mini ? "plus-lg" : "dash-lg"} />
        {book.mini && " Momo"}
      </button>
    </div>
  );
}
export function ReturnLink() {
  const { url, lesson, path } = useStudio();
  return (
    <Link
      className="ds-link"
      to={lesson ? url("lesson", lesson) : path("subjects")}
    >
      <I n="arrow-left" />
      {lesson ? "Return to lesson" : "Subject library"}
    </Link>
  );
}
export function ActivityHeader({
  title,
  topic,
  children,
}: {
  title: string;
  topic?: string;
  children?: ReactNode;
}) {
  return (
    <header className="ds-activity-header">
      <div>
        <h1>{title}</h1>
        {topic && <p>{topic}</p>}
      </div>
      {children}
      <ReturnLink />
    </header>
  );
}

export function ActivityGuide({
  mood,
  children,
}: {
  mood: Mood;
  children: ReactNode;
}) {
  const { book } = useStudio();
  return (
    <div className={"ds-scene" + (book.mini ? " is-small" : "")}>
      <Landscape />
      <Guide mood={mood} />
      <div className="ds-guidance">{children}</div>
    </div>
  );
}

export function Heading({
  title,
  sub,
  children,
}: {
  title: string;
  sub?: string;
  children?: ReactNode;
}) {
  return (
    <div className="ds-between">
      <div>
        {sub && <div className="ds-kicker">{sub}</div>}
        <h1>{title}</h1>
      </div>
      {children}
    </div>
  );
}
export function Meter({ value, total }: { value: number; total: number }) {
  return (
    <div className="ds-meter" aria-hidden="true">
      <div style={{ width: (total ? (100 * value) / total : 0) + "%" }} />
    </div>
  );
}
