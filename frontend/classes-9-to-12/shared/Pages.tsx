import { lazy } from "react";

function page(name: "Subjects" | "Curriculum" | "Lesson" | "Analytics") {
  return lazy(async () => ({ default: (await import("./StudySpace"))[name] }));
}
export const Dashboard = lazy(() => import("./Home"));
export const Subjects = page("Subjects");
export const Curriculum = page("Curriculum");
export const Lesson = page("Lesson");
export const Analytics = page("Analytics");
