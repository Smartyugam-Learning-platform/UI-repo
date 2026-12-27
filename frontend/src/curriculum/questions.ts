import type { Question } from "../data/catalog";

export const extra: Question[] = [
  {
    q: "Which change increases current at a fixed voltage?",
    choices: [
      "Double the resistance",
      "Halve the resistance",
      "Open the circuit",
    ],
    answer: 1,
    why: "Current is inversely proportional to resistance at fixed voltage.",
  },
  {
    q: "Write the SI unit of electric charge.",
    choices: ["Coulomb"],
    answer: 0,
    accepted: ["coulomb", "coulombs", "c"],
    why: "Charge is measured in coulombs, symbol C.",
  },
];
export const writtenQuestion: Question = {
  q: "Explain how to find the resistance of two resistors connected in series.",
  choices: [],
  answer: 0,
  why: "The current through both resistors is equal. Their potential differences add, so V = IR₁ + IR₂ and equivalent resistance is R₁ + R₂.",
};

export const plannerExample = {
  title: "Revise current and resistance",
  subject: "Physics",
};
