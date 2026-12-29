import { lazy } from "react";

// Load the lesson tools and visualisations only when a student opens them.
export const Lesson = lazy(async () => ({
  default: (await import("./Learn")).Lesson,
}));
export const AITutor = lazy(async () => ({
  default: (await import("./Learn")).AITutor,
}));
export const VoiceLearning = lazy(async () => ({
  default: (await import("./Learn")).VoiceLearning,
}));
export const IllustratedLesson = lazy(async () => ({
  default: (await import("./Learn")).IllustratedLesson,
}));
export const Lab = lazy(async () => ({
  default: (await import("./Experiments")).Lab,
}));
export const Videos = lazy(async () => ({
  default: (await import("./Experiments")).Videos,
}));
