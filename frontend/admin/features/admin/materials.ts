import { classes } from "../../curriculum/classes";
import { boardNames } from "../../data/catalog";
import type { Doc } from "../../data/workflows";
import { getCurriculum } from "../../services/curriculum";
import { useStore } from "../../store/local";

export type Unit = {
  id: string;
  board: string;
  grade: string;
  subject: string;
  chapter: string;
  objective: string;
};
export const initialUnits: Unit[] = [
  {
    id: "plant",
    board: "CBSE",
    grade: "3",
    subject: "Science",
    chapter: "Plant structures",
    objective: "Identify roots, stems and leaves.",
  },
];
export type Scope = { board: string; grade: string };
export const groups = [
  {
    label: "LKG–5",
    name: "Little Explorers",
    icon: "puzzle",
    world: "explorers",
  },
  {
    label: "Classes 6–8",
    name: "Discovery Studio",
    icon: "flask",
    world: "discovery",
  },
  {
    label: "Classes 9–12",
    name: "Scholar OS",
    icon: "mortarboard",
    world: "scholar",
  },
].map((g) => ({ ...g, classes: classes.filter((c) => c.world === g.world) }));
export function selection(params: URLSearchParams) {
  const grade =
    classes.find((c) => c.grade === params.get("grade"))?.grade ??
    classes[0].grade;
  const board =
    boardNames.find((b) => b === params.get("board")) ?? boardNames[0];
  return { grade, board };
}
export function inClass(scope: Scope, entry: Scope) {
  return entry.grade === scope.grade && entry.board === scope.board;
}
export function libraryPath({ grade, board }: Scope) {
  return "/admin/library?" + new URLSearchParams({ grade, board });
}
export function uploadPath(
  { grade, board }: Scope,
  kind: "Book" | "Syllabus",
  subject = "",
) {
  return (
    "/admin/upload?" + new URLSearchParams({ grade, board, kind, subject })
  );
}
export const reviewPath = (id: string) =>
  "/admin/verification?doc=" + encodeURIComponent(id);
export const matchName = (value: string) =>
  value.trim().replace(/\s+/g, " ").toLowerCase();
export function useSyllabus(scope: Scope, docs: Doc[]) {
  const { values } = useStore();
  const units = (values.curriculumUnits ?? initialUnits) as Unit[];
  const course = getCurriculum(scope);
  const subjects = new Map<
    string,
    {
      name: string;
      chapters: { title: string; description: string; source: string }[];
    }
  >();
  function subject(name: string) {
    const key = matchName(name);
    if (!subjects.has(key))
      subjects.set(key, { name: name.trim(), chapters: [] });
    return subjects.get(key)!;
  }
  for (const i of course.ids) {
    const topic = course.topics[i];
    topic.chapters.forEach((title, index) =>
      subject(topic.name).chapters.push({
        title,
        description: topic.text[index],
        source: "Sample",
      }),
    );
  }
  for (const unit of units.filter((u) => inClass(scope, u))) {
    subject(unit.subject).chapters.push({
      title: unit.chapter,
      description: unit.objective,
      source: "Curriculum",
    });
  }
  for (const d of docs.filter(
    (d) => inClass(scope, d) && d.status === "Published",
  )) {
    for (const part of d.body.trim().split(/\n(?=Chapter\s+\d+)/i)) {
      const m = part.match(
        /^Chapter\s+(\d+)\s*[·:.-]?\s*([^\n]+)\n?([\s\S]*)/i,
      );
      subject(d.subject).chapters.push({
        title: m?.[2]?.trim() || d.title,
        description: m?.[3]?.trim() || part,
        source: d.title,
      });
    }
  }
  return Array.from(subjects.values());
}
