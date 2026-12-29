import { dialogue } from "./visuals";
import { useEffect, useMemo, useState } from "react";
import { useStore } from "../../src/store/local";
import { samples, type Question } from "./samples";

export const experiments = {
  plant: "Plant growth",
  circuit: "Electric circuit",
  graph: "Linear graph",
  orbit: "Planet orbit",
  water: "Water cycle",
  cell: "Plant cell",
  geometry: "Geometry",
};
export type Experiment = keyof typeof experiments;
export type Lesson = {
  id: string;
  title: string;
  text: string;
  lab?: Experiment;
  panels?: string[];
};
export type Item = Question & { id: string; hint?: string };
export type Subject = {
  id: string;
  name: string;
  lessons: Lesson[];
  questions?: Item[];
};
type Assignment = { id: string; subject: string; board: string; grade: string };
type Unit = Assignment & { chapter: string; objective: string };
type Publication = Assignment & { status: string; title: string; body: string };
const normalize = (s: string) => s.trim().replace(/\s+/g, " ").toLowerCase();
const slug = (s: string) => normalize(s).replaceAll(" ", "-");
const labFor: Record<string, Experiment[]> = {
  science: ["plant", "plant", "cell", "water", "plant", "plant"],
  physics: ["circuit"],
  mathematics: ["graph"],
};
// Sample questions follow the topic order of the bundled offline lessons.
const questionChapters: Record<string, number[]> = {
  science: [6, 1, 2, 0],
  physics: [2, 3, 4],
  mathematics: [2, 3, 0],
  english: [0, 2, 4],
};
function catalogue(
  grade: string,
  board: string,
  units: Unit[],
  docs: Publication[],
) {
  const list: Subject[] = samples(grade).map(
    ({ name, chapters, text, questions }) => {
      const id = slug(name);
      const labs = labFor[id];
      return {
        name,
        id,
        lessons: chapters.map((title, i) => ({
          id: id + "-" + slug(title),
          title,
          text: text[i],
          lab: labs?.length === 1 ? labs[0] : labs?.[i],
          panels:
            labs?.[i] === "plant"
              ? dialogue.map((parts) => parts.join(". "))
              : undefined,
        })),
        questions: questions.map((q, index) => {
          const chapter = chapters[questionChapters[id]?.[index]];
          return {
            ...q,
            id: id + "-" + slug(q.q),
            unitId: chapter ? id + "-" + slug(chapter) : undefined,
          };
        }),
      };
    },
  );
  function append(a: Assignment, lesson: Lesson) {
    if (
      a.grade !== grade ||
      a.board !== board ||
      !a.subject.trim() ||
      !lesson.title.trim()
    )
      return;
    let s = list.find((x) => normalize(x.name) === normalize(a.subject));
    if (!s) {
      s = {
        id: "subject-" + normalize(a.subject),
        name: a.subject.trim(),
        lessons: [],
      };
      list.push(s);
    }
    s.lessons.push(lesson);
  }
  for (const u of units)
    append(u, { id: "unit-" + u.id, title: u.chapter, text: u.objective });
  for (const d of docs)
    if (d.status === "Published") {
      const chapters = d.body.trim().split(/\n(?=Chapter\s+\d+)/i);
      for (const part of chapters) {
        const match = part.match(
          /^Chapter\s+(\d+)\s*[·:.-]?\s*([^\n]+)\n?([\s\S]*)/i,
        );
        append(d, {
          id: "doc-" + d.id + "-" + (match?.[1] ?? "intro"),
          title: match?.[2]?.trim() || d.title,
          text: match?.[3]?.trim() || part,
        });
      }
    }
  return list;
}

// A configured endpoint replaces the demo completely, including for an empty class.
const endpoint = (
  import.meta as ImportMeta & { env: { VITE_DISCOVERY_CATALOG_URL?: string } }
).env.VITE_DISCOVERY_CATALOG_URL;
function validate(data: Subject[]) {
  const ids = new Set<string>();
  function unique(id: string) {
    if (typeof id !== "string" || !id.trim() || ids.has(id)) throw Error();
    ids.add(id);
  }
  if (!Array.isArray(data)) throw Error();
  for (const subject of data) {
    unique(subject.id);
    if (!subject.name.trim() || !Array.isArray(subject.lessons)) throw Error();
    for (const lesson of subject.lessons) {
      unique(lesson.id);
      if (
        !lesson.title.trim() ||
        typeof lesson.text !== "string" ||
        (lesson.lab && !Object.hasOwn(experiments, lesson.lab)) ||
        (lesson.panels &&
          (!Array.isArray(lesson.panels) ||
            !lesson.panels.every((p) => typeof p === "string")))
      )
        throw Error();
    }
    if (subject.questions !== undefined && !Array.isArray(subject.questions))
      throw Error();
    for (const item of subject.questions ?? []) {
      unique(item.id);
      if (
        !item.q.trim() ||
        (item.hint !== undefined && typeof item.hint !== "string") ||
        typeof item.why !== "string" ||
        !Array.isArray(item.choices) ||
        !item.choices.every((x) => typeof x === "string") ||
        !Number.isInteger(item.answer) ||
        !item.choices[item.answer]
      )
        throw Error();
    }
  }
  return data;
}
export function useCatalogue() {
  const {
    values,
    profile: { grade, board },
  } = useStore();
  const units = values.curriculumUnits as Unit[] | undefined,
    docs = (values.workflow as { docs: Publication[] } | undefined)?.docs;
  const demo = useMemo(
    () => (endpoint ? [] : catalogue(grade, board, units ?? [], docs ?? [])),
    [grade, board, units, docs],
  );
  const [remote, setRemote] = useState<Subject[]>(),
    [error, setError] = useState(false),
    [request, reload] = useState(0);
  useEffect(() => {
    if (!endpoint) return;
    let controller: AbortController;
    async function load() {
      controller?.abort();
      controller = new AbortController();
      const { signal } = controller;
      try {
        const url = new URL(endpoint!, location.href);
        url.searchParams.set("grade", grade);
        url.searchParams.set("board", board);
        const response = await fetch(url, { signal, cache: "no-store" });
        if (!response.ok) throw Error();
        const subjects = validate(await response.json());
        if (!signal.aborted) {
          setRemote(subjects);
          setError(false);
        }
      } catch {
        if (!signal.aborted) setError(true);
      }
    }
    void load();
    window.addEventListener("focus", load);
    const timer = window.setInterval(() => {
      if (!document.hidden) void load();
    }, 60000);
    return () => {
      controller.abort();
      window.removeEventListener("focus", load);
      clearInterval(timer);
    };
  }, [grade, board, request]);
  return {
    list: endpoint ? remote : demo,
    error,
    retry: () => {
      setError(false);
      reload((n) => n + 1);
    },
  };
}
