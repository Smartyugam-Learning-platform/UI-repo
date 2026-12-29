import type { SeniorGrade } from "../../../src/curriculum/config";
import type { Marking } from "../../shared/Assessment";

export type Track = {
  name: string;
  description: string;
  levels: SeniorGrade[];
  exam: { seconds: number; perTopic: number; marks: Marking };
};

export const tracks: Record<SeniorGrade, Track> = {
  "10": {
    name: "NEET Foundation",
    description:
      "Build core science concepts, then try a short introductory set.",
    levels: ["10"],
    exam: {
      seconds: 480,
      perTopic: 1,
      marks: { correct: 1, wrong: 0, skipped: 0 },
    },
  },
  "11": {
    name: "NEET Preparation",
    description:
      "Work through Class 11 chapters and check your understanding with timed practice.",
    levels: ["11"],
    exam: {
      seconds: 600,
      perTopic: 2,
      marks: { correct: 2, wrong: 0, skipped: 0 },
    },
  },
  "12": {
    name: "NEET Intensive Preparation",
    description:
      "Revise Classes 11 and 12, practise mixed papers and analyse weak topics.",
    levels: ["11", "12"],
    exam: {
      seconds: 900,
      perTopic: 1,
      marks: { correct: 4, wrong: -1, skipped: 0 },
    },
  },
};
