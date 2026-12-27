import type { Topic } from "../data/catalog";
import type { Grade } from "./config";

const courses: Partial<
  Record<Grade, [string, string, string, string[], number]>
> = {
  "6": [
    "Sorting materials",
    "Compare samples under the same light. Transparent materials let you see objects clearly through them.",
    "Which sample is usually transparent?",
    ["Clear glass", "Wood", "Brick"],
    0,
  ],
  "7": [
    "Heat transfer",
    "Conduction transfers thermal energy through contact. Metals conduct heat faster than wood.",
    "Which handle conducts heat most quickly?",
    ["Wood", "Copper", "Cork"],
    1,
  ],
  "8": [
    "Force and pressure",
    "Pressure is force divided by contact area. A 20 N force over 2 m² produces 10 Pa.",
    "Find the pressure of 30 N over 3 m².",
    ["90 Pa", "27 Pa", "10 Pa"],
    2,
  ],
  "9": [
    "Distance and motion",
    "Average speed is total distance divided by elapsed time. A runner covering 100 m in 20 s averages 5 m/s.",
    "Find the average speed over 150 m in 30 s.",
    ["5 m/s", "30 m/s", "45 m/s"],
    0,
  ],
};
export function science(grade: Grade, base: Topic): Topic {
  const entry = courses[grade];
  if (!entry) return base;
  const [title, text, q, choices, answer] = entry;
  return {
    ...base,
    icon: "flask",
    place: "Science",
    chapters: [...base.chapters, title],
    text: [...base.text, text],
    questions: [{ q, choices, answer, why: text }, ...base.questions],
  };
}
export const english: Topic = {
  name: "English",
  place: "Reading and writing",
  icon: "book",
  chapters: [
    "Reading evidence",
    "Context clues",
    "Active voice",
    "Precise descriptions",
    "Sequencing",
    "Writing a summary",
  ],
  text: [
    "A claim needs support. Look for observations or examples that can be checked against the text.",
    "Use surrounding sentences to infer the meaning of an unfamiliar word. Test your meaning by reading the passage again.",
    "In the active voice the subject performs the action. For example, the team recorded the temperature.",
    "Replace vague words with measurable details. A rise of three degrees is more precise than a large rise.",
    "Time markers such as initially and subsequently show the sequence of events.",
    "State the central idea in your own words and retain only the details needed to support it.",
  ],
  questions: [
    {
      q: "Which is measurable evidence?",
      choices: ["It felt hot", "The temperature rose 3 °C", "It was pleasant"],
      answer: 1,
      why: "The temperature change can be checked.",
    },
    {
      q: "Choose the active sentence.",
      choices: [
        "The team collected data.",
        "Data was collected.",
        "Data was recorded.",
      ],
      answer: 0,
      why: "The team performs the action.",
    },
    {
      q: "Which word signals sequence?",
      choices: ["Similarly", "However", "Subsequently"],
      answer: 2,
      why: "Subsequently means after an earlier event.",
    },
  ],
};
