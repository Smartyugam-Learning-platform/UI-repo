import { boardNames, gradeName, pages, scholarPages } from "../data/catalog";

export type Grade =
  | "LKG"
  | "UKG"
  | "1"
  | "2"
  | "3"
  | "4"
  | "5"
  | "6"
  | "7"
  | "8"
  | "9"
  | SeniorGrade;
export type SeniorGrade = "10" | "11" | "12";
type WorldFor<G> = G extends "9" | SeniorGrade
  ? "scholar"
  : G extends "6" | "7" | "8"
    ? "discovery"
    : "explorers";
export function worldForGrade<G extends Grade>(grade: G): WorldFor<G> {
  return (
    Number(grade) >= 9
      ? "scholar"
      : Number(grade) >= 6
        ? "discovery"
        : "explorers"
  ) as WorldFor<G>;
}

export function defineClass<G extends Grade>(options: {
  grade: G;
  subjects: number[];
  complexity: string;
  stream?: string;
}) {
  const { grade } = options;
  const world = worldForGrade(grade);
  const neet: SeniorGrade | null =
    grade === "10" || grade === "11" || grade === "12" ? grade : null;
  return {
    ...options,
    id: Number(grade) ? "class-" + grade.padStart(2, "0") : grade.toLowerCase(),
    displayName: gradeName(grade),
    world,
    neet,
    boards: boardNames,
    features:
      world === "scholar"
        ? Object.keys(scholarPages).filter((page) =>
            page === "neet"
              ? !!neet
              : (page !== "lab" && page !== "missions") || grade === "9",
          )
        : Object.keys(world === "discovery" ? discoveryPages : pages.explorers),
    modes:
      world === "scholar"
        ? [
            "Lessons",
            "Voice",
            "Practice",
            "Exams",
            "Revision",
            ...(grade === "9" ? ["Lab"] : []),
          ]
        : world === "discovery"
          ? ["Lessons", "Voice", "Lab", "Practice"]
          : ["Stories", "Voice", "Games", "Quiz"],
  };
}
export type ClassConfig = ReturnType<typeof defineClass>;

export const discoveryPages: Record<string, string> = {
  home: "Studio dashboard",
  subjects: "Subject library",
  syllabus: "Syllabus explorer",
  lesson: "Lesson workspace",
  tutor: "AI tutor",
  voice: "Voice learning",
  comic: "Illustrated lessons",
  lab: "Visual lab",
  videos: "Video library",
  practice: "Practice zone",
  results: "Assessment results",
  missions: "Daily goals",
  achievements: "Achievements",
  progress: "Progress and revision",
};
