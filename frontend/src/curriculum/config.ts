import { boardNames, gradeName, pages } from "../data/catalog";

export type Grade =
  "LKG" | "UKG" | "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8";
type WorldFor<G> = G extends "6" | "7" | "8" ? "discovery" : "explorers";
export function worldForGrade<G extends Grade>(grade: G): WorldFor<G> {
  return (Number(grade) >= 6 ? "discovery" : "explorers") as WorldFor<G>;
}

export function defineClass<G extends Grade>(options: {
  grade: G;
  subjects: number[];
  complexity: string;
}) {
  const { grade } = options;
  return {
    ...options,
    id: Number(grade) ? "class-" + grade.padStart(2, "0") : grade.toLowerCase(),
    displayName: gradeName(grade),
    world: worldForGrade(grade),
    boards: boardNames,
    features:
      worldForGrade(grade) === "discovery"
        ? Object.keys(discoveryPages)
        : Object.keys(pages.explorers),
    modes:
      worldForGrade(grade) === "discovery"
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
