import { Link } from "react-router-dom";
import {
  createContext,
  useContext,
  Suspense,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  CourseContext,
  useLesson,
  useMine,
  useStore,
} from "../../src/store/local";
import { getCurriculum, outline } from "../../src/services/curriculum";
import type { Question, Topic } from "../../src/data/catalog";

type Lesson = { id: string; title: string; text: string; chapter?: string };
type Subject = {
  id: string;
  name: string;
  lessons: Lesson[];
  questions?: Question[];
};
type Entry = { id: string; subject: string; grade: string; board: string };
type Unit = Entry & { chapter: string; objective: string };
type Publication = Entry & { status: string; title: string; body: string };
const endpoint = (
  import.meta as ImportMeta & { env: { VITE_SCHOLAR_CATALOG_URL?: string } }
).env.VITE_SCHOLAR_CATALOG_URL;
const normalize = (s: string) => s.trim().replace(/\s+/g, " ").toLowerCase();
function released(
  grade: string,
  board: string,
  units: Unit[],
  docs: Publication[],
) {
  const subjects = new Map<string, Subject>();
  function append(a: Entry, lesson: Lesson) {
    if (
      a.grade !== grade ||
      a.board !== board ||
      !a.subject.trim() ||
      !lesson.title.trim()
    )
      return;
    const id = "local-" + normalize(a.subject);
    const s = subjects.get(id) ?? {
      id,
      name: a.subject.trim(),
      lessons: [] as Lesson[],
    };
    s.lessons.push(lesson);
    subjects.set(id, s);
  }
  for (const u of units)
    append(u, { id: "unit-" + u.id, title: u.chapter, text: u.objective });
  for (const d of docs)
    if (d.status === "Published") {
      for (const part of d.body.trim().split(/\n(?=Chapter\s+\d+)/i)) {
        const m = part.match(
          /^Chapter\s+(\d+)\s*[·:.-]?\s*([^\n]+)\n?([\s\S]*)/i,
        );
        append(d, {
          id: "doc-" + d.id + "-" + (m?.[1] ?? "intro"),
          title: m?.[2]?.trim() || d.title,
          text: m?.[3]?.trim() || part,
        });
      }
    }
  return Array.from(subjects.values());
}
function validate(data: Subject[]) {
  if (!Array.isArray(data)) throw Error();
  const ids = new Set<string>();
  function unique(id: string) {
    if (typeof id !== "string" || !id.trim() || ids.has(id)) throw Error();
    ids.add(id);
  }
  for (const s of data) {
    unique(s.id);
    if (
      !s.name.trim() ||
      !Array.isArray(s.lessons) ||
      !Array.isArray(s.questions ?? [])
    )
      throw Error();
    for (const l of s.lessons) {
      unique(JSON.stringify([s.id, l.id]));
      if (
        !l.title.trim() ||
        typeof l.text !== "string" ||
        (l.chapter != null && typeof l.chapter !== "string")
      )
        throw Error();
    }
    for (const q of s.questions ?? []) {
      if (
        !q.q.trim() ||
        typeof q.why !== "string" ||
        !Array.isArray(q.choices) ||
        !q.choices.every((c) => typeof c === "string") ||
        !Number.isInteger(q.answer) ||
        !q.choices[q.answer]
      )
        throw Error();
    }
  }
  return data;
}

// Keep existing numeric subject slots for notes and attempts. Never reuse a
// removed subject's slot when an administrator changes the catalogue order.
function merge(
  base: ReturnType<typeof getCurriculum>,
  items: Subject[],
  slots: string[],
  remote: boolean,
) {
  const topics: Topic[] = remote ? [] : [...base.topics];
  const ids = remote ? [] : [...base.ids];
  const groups = new Map<number, string[]>();
  if (!remote)
    for (const s of base.subjects)
      groups.set(
        s.id,
        s.chapters.flatMap((c) =>
          c.topics.flatMap((t) => t.lessons.map(() => c.title)),
        ),
      );
  for (const s of items) {
    const existing = remote
      ? undefined
      : base.ids.find((i) => normalize(topics[i].name) === normalize(s.name));
    const id = existing ?? 10 + slots.indexOf(s.id);
    const prev = topics[id];
    if (!ids.includes(id)) ids.push(id);
    const chapters = prev?.chapters ?? [];
    topics[id] = {
      ...prev,
      name: prev?.name ?? s.name,
      place: s.name,
      icon: prev?.icon ?? "book",
      chapters: [...chapters, ...s.lessons.map((l) => l.title)],
      text: [...(prev?.text ?? []), ...s.lessons.map((l) => l.text)],
      lessonKeys: [
        ...chapters.map((_, i) => id + "-" + i),
        ...s.lessons.map((l) => id + "-published-" + l.id),
      ],
      questions: prev?.questions ?? s.questions ?? [],
    };
    groups.set(id, [
      ...(groups.get(id) ?? []),
      ...s.lessons.map((l) => l.chapter || l.title),
    ]);
  }
  return {
    ...base,
    topics,
    ids,
    examItems: (id: number) =>
      !remote && base.ids.includes(id)
        ? base.examItems(id)
        : (topics[id]?.questions ?? []),
    subjects: ids.map((id) => ({
      id,
      name: topics[id].name,
      chapters: outline(topics[id], groups.get(id)),
    })),
  };
}

const Status = createContext<{
  failed: boolean;
  loading: boolean;
  retry: () => void;
}>({ failed: false, loading: false, retry: () => {} });
export function ScholarCatalogue({ children }: { children: ReactNode }) {
  const { profile, values } = useStore();
  const { grade, board } = profile;
  const units = values.curriculumUnits as Unit[] | undefined;
  const docs = (values.workflow as { docs: Publication[] } | undefined)?.docs;
  const [remote, setRemote] = useState<Subject[]>(),
    [failed, fail] = useState(false),
    [request, retry] = useState(0);
  const [stored, save] = useMine<string[]>(
    "scholar.subjectSlots." + grade + "." + board,
    [],
  );
  const items = useMemo(
    () =>
      endpoint
        ? (remote ?? [])
        : released(grade, board, units ?? [], docs ?? []),
    [remote, grade, board, units, docs],
  );
  const slots = useMemo(
    () => Array.from(new Set([...stored, ...items.map((s) => s.id)])),
    [stored, items],
  );
  useEffect(() => {
    if (slots.length !== stored.length) save(slots);
  }, [slots, stored, save]);
  const course = useMemo(
    () => merge(getCurriculum(profile), items, slots, !!endpoint),
    [profile, items, slots],
  );
  useEffect(() => {
    if (!endpoint) return;
    let controller: AbortController;
    async function refresh() {
      controller?.abort();
      controller = new AbortController();
      const { signal } = controller;
      try {
        const url = new URL(endpoint!, location.href);
        url.searchParams.set("grade", grade);
        url.searchParams.set("board", board);
        const response = await fetch(url, { signal, cache: "no-store" });
        if (!response.ok) throw Error();
        const data = validate(await response.json());
        if (!signal.aborted) {
          setRemote(data);
          fail(false);
        }
      } catch {
        if (!signal.aborted) fail(true);
      }
    }
    void refresh();
    window.addEventListener("focus", refresh);
    const timer = setInterval(() => {
      if (!document.hidden) void refresh();
    }, 60000);
    return () => {
      controller.abort();
      window.removeEventListener("focus", refresh);
      clearInterval(timer);
    };
  }, [grade, board, request]);

  return (
    <CourseContext.Provider value={course}>
      <Status.Provider
        value={{
          failed,
          loading: !!endpoint && !remote,
          retry: () => {
            fail(false);
            retry((n) => n + 1);
          },
        }}
      >
        {children}
      </Status.Provider>
    </CourseContext.Provider>
  );
}

export function ScholarContent({
  children,
  page,
}: {
  children: ReactNode;
  page: string;
}) {
  const { failed, loading, retry } = useContext(Status);
  const { topics, id, select, ids, examItems } = useLesson("scholar");
  const [active] = useMine("activeExam", null);
  const topic = topics[id];
  const needsLesson = [
    "lesson",
    "comic",
    "videos",
    "voice",
    "tutor",
    "lab",
  ].includes(page);
  const needsQuestions = ["practice", "revision"].includes(page);
  const empty = needsLesson
    ? !topic?.chapters.length
    : needsQuestions
      ? !topic?.questions.length
      : page === "exam"
        ? !active && (!topic || !examItems(id).length)
        : !topic && ["exams", "planner", "questions"].includes(page);
  const options = ids.filter((i) =>
    needsLesson ? topics[i].chapters.length : topics[i].questions.length,
  );
  const waiting = <p role="status">Loading study materials…</p>;
  return (
    <>
      {failed && (
        <div className="panel row spread" role="alert">
          {loading
            ? "Couldn’t load your subjects."
            : "Showing the last available subjects."}
          <button className="chip" onClick={retry}>
            Retry
          </button>
        </div>
      )}
      {loading ? (
        !failed && waiting
      ) : empty ? (
        <section className="panel stack">
          <h1>
            {needsLesson
              ? "No lessons yet"
              : topic
                ? "No questions yet"
                : "No subjects yet"}
          </h1>
          <p>
            {topic
              ? "New material for " +
                topic.name +
                " will appear here when published."
              : "Your subjects will appear here when published."}
          </p>
          <div className="row">
            {options.map((i) => (
              <button key={i} className="chip" onClick={() => select(i)}>
                {topics[i].name}
              </button>
            ))}
            <Link className="text-button" to="/scholar/subjects">
              All subjects
            </Link>
          </div>
        </section>
      ) : (
        <Suspense
          key={
            ["practice", "revision", "tutor", "voice"].includes(page)
              ? page + "-" + id
              : page
          }
          fallback={waiting}
        >
          {children}
        </Suspense>
      )}
    </>
  );
}
