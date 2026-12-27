import { useMine } from "../../src/store/local";
import { Link } from "react-router-dom";
import { I } from "../../src/components/ui";

type Section = {
  key: string;
  title: string;
  hint: string;
  icon: string;
  children?: string[];
};
const main: Section[] = [
  {
    key: "home",
    title: "Home",
    hint: "Pick up where you left off",
    icon: "house-door",
  },
  {
    key: "subjects",
    title: "My subjects",
    hint: "Find a chapter or lesson",
    icon: "book",
    children: ["curriculum", "lesson", "comic", "videos"],
  },
  {
    key: "practice",
    title: "Practice & tests",
    hint: "Try questions or take a test",
    icon: "pencil-square",
    children: ["questions", "exams", "exam", "results"],
  },
  {
    key: "tutor",
    title: "AI tutor",
    hint: "Type or speak a question",
    icon: "chat-dots",
    children: ["voice"],
  },
  {
    key: "revision",
    title: "Revision",
    hint: "Notes and flashcards",
    icon: "layers",
    children: ["notes"],
  },
  {
    key: "planner",
    title: "Planner",
    hint: "Plan study time and exams",
    icon: "calendar3",
    children: ["missions"],
  },
  {
    key: "analytics",
    title: "My progress",
    hint: "See scores and milestones",
    icon: "bar-chart-line",
    children: ["achievements"],
  },
  {
    key: "lab",
    title: "Visual lab",
    hint: "Try an experiment",
    icon: "bezier2",
  },
  {
    key: "neet",
    title: "NEET preparation",
    hint: "Study for the entrance exam",
    icon: "journal-medical",
  },
];

const modes: Record<string, Section[]> = {
  practice: [
    {
      key: "practice",
      title: "Practice",
      hint: "Hints and instant feedback",
      icon: "pencil",
    },
    {
      key: "exams",
      title: "Mock tests",
      hint: "Timed, with scores at the end",
      icon: "stopwatch",
    },
    {
      key: "questions",
      title: "Question bank",
      hint: "Find and save questions",
      icon: "collection",
    },
  ],
  revision: [
    {
      key: "revision",
      title: "Flashcards",
      hint: "Check what you remember",
      icon: "layers",
    },
    {
      key: "notes",
      title: "Notes & bookmarks",
      hint: "Revisit saved lessons",
      icon: "journal-bookmark",
    },
  ],
  analytics: [
    {
      key: "analytics",
      title: "Overview",
      hint: "Check your progress",
      icon: "graph-up",
    },
    {
      key: "achievements",
      title: "Achievements",
      hint: "See milestones you’ve reached",
      icon: "award",
    },
  ],
  planner: [
    {
      key: "planner",
      title: "Study plan",
      hint: "Schedule tasks and exams",
      icon: "calendar3",
    },
    {
      key: "missions",
      title: "Daily goals",
      hint: "Check today’s activities",
      icon: "bullseye",
    },
  ],
};
export function sectionFor(page: string) {
  return main.find((s) => s.key === page || s.children?.includes(page));
}
export function modesFor(page: string, features?: string[]) {
  const owner = sectionFor(page);
  const links =
    owner &&
    modes[owner.key]?.filter((m) => !features || features.includes(m.key));
  return links && links.length > 1 && links.some((m) => m.key === page)
    ? links
    : undefined;
}

type NavigationProps = {
  base: string;
  page: string;
  features?: string[];
  onClose?: () => void;
};
export function ScholarLinks({
  base,
  page,
  features,
  onClose,
}: NavigationProps) {
  const selected = sectionFor(page);
  return (
    <>
      {main
        .filter((s) => !features || features.includes(s.key))
        .map((s) => (
          <Link
            key={s.key}
            to={base + s.key}
            onClick={onClose}
            data-tool={s.key}
            title={s.title + " · " + s.hint}
            aria-label={s.title}
            aria-current={s === selected ? "page" : undefined}
            className={s === selected ? "current" : ""}
          >
            <I n={s.icon} />
            <span>
              {s.title}
              <small>{s.hint}</small>
            </span>
          </Link>
        ))}
    </>
  );
}
export function ScholarModes({ page, base, features }: NavigationProps) {
  const [exam] = useMine("activeExam", null);
  const items = modesFor(page, features)?.map((m) =>
    m.key === "exams" && exam
      ? { ...m, title: "Resume test", hint: "Return to your timed test" }
      : m,
  );
  if (!items) return null;
  const owner = sectionFor(page)!;
  return (
    <header className="sc-views">
      <h1>{owner.title}</h1>
      <nav aria-label={owner.title}>
        {items.map((s) => (
          <Link
            key={s.key}
            to={base + (s.key === "exams" && exam ? "exam" : s.key)}
            aria-current={s.key === page ? "page" : undefined}
            title={s.hint}
          >
            <I n={s.icon} />
            <span>
              {s.title}
              <small>{s.hint}</small>
            </span>
          </Link>
        ))}
      </nav>
      <p className="sc-mode-hint">{items.find((i) => i.key === page)?.hint}</p>
    </header>
  );
}
