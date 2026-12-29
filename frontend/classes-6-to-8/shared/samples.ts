// Bundled sample content for offline classes. Only used without a configured catalogue.
export type Question = {
  unitId?: string;
  q: string;
  choices: string[];
  answer: number;
  why: string;
  accepted?: string[];
};
export type Topic = {
  diagram?: "seed" | "Linear graph" | "Electric circuit";
  formula?: string;
  name: string;
  place: string;
  icon: string;
  chapters: string[];
  text: string[];
  questions: Question[];
};
const question = (
  q: string,
  choices: string[],
  answer: number,
  why: string,
) => ({ q, choices, answer, why });
const topics: Topic[] = [
  {
    name: "Science",
    place: "Science Garden",
    icon: "flower1",
    chapters: [
      "Meet the plants",
      "Roots and stems",
      "Leaves and sunlight",
      "Water and growth",
      "Flowers and fruits",
      "Garden challenge",
    ],
    text: [
      "A seed holds the beginning of a new plant. With water, air and the right warmth, it can begin to grow.",
      "Roots anchor the plant and take up water. The stem supports the leaves and carries water upward.",
      "Leaves capture sunlight. A plant uses light, water and carbon dioxide to make sugars.",
      "Water moves from the roots into the stem and leaves. Too much water can leave roots without enough air.",
      "Flowers can develop into fruits that protect seeds. Animals and wind help spread seeds.",
      "Follow the journey from seed to flowering plant and explain what each part does.",
    ],
    questions: [
      question(
        "Which part takes up water from the soil?",
        ["Flower", "Root", "Leaf"],
        1,
        "Roots absorb water and anchor the plant.",
      ),
      question(
        "What does a leaf use to make food?",
        ["Sunlight", "Sand", "Moon rocks"],
        0,
        "Leaves use sunlight to make sugars.",
      ),
      question(
        "Where can a new plant begin?",
        ["In a pebble", "In a seed", "In a cloud"],
        1,
        "A seed contains a young plant.",
      ),
    ],
  },
  {
    name: "Physics",
    place: "Circuit studio",
    icon: "lightning-charge",
    chapters: [
      "Electric current",
      "Potential difference",
      "Resistance",
      "Series circuits",
      "Power and energy",
      "Circuit practice",
    ],
    text: [
      "Electric current is the rate of flow of charge. A current of one ampere transfers one coulomb each second.",
      "Potential difference is energy transferred per unit charge. A battery supplies a potential difference across a circuit.",
      "For an ohmic resistor at constant temperature, V = IR. With 6 V across 3 Ω, current is 2 A.",
      "In a series circuit the current is the same in every component. Resistances add together.",
      "Electric power is energy transferred per second. Use P = VI to connect power, voltage and current.",
      "Calculate current first, then use it to find the power dissipated by a resistor.",
    ],
    questions: [
      question(
        "A 6 V battery drives a 3 Ω resistor. Find the current.",
        ["0.5 A", "2 A", "18 A"],
        1,
        "I = V/R = 6/3 = 2 A.",
      ),
      question(
        "Two 4 Ω resistors in series have a total resistance of …",
        ["2 Ω", "4 Ω", "8 Ω"],
        2,
        "Series resistances add: 4 + 4 = 8 Ω.",
      ),
      question(
        "A device draws 2 A at 6 V. What is its power?",
        ["12 W", "3 W", "8 W"],
        0,
        "P = VI = 6 × 2 = 12 W.",
      ),
    ],
  },
  {
    name: "Mathematics",
    place: "Graph studio",
    icon: "graph-up",
    chapters: [
      "Linear relationships",
      "Reading axes",
      "Slope",
      "Intercepts",
      "Graph a line",
      "Graph practice",
    ],
    text: [
      "A straight-line graph represents a constant rate of change. In y = mx + c, m is the slope and c the vertical intercept.",
      "Plot the horizontal coordinate first, then the vertical coordinate.",
      "Slope is the change in y divided by the change in x.",
      "Set x to zero to find the vertical intercept.",
      "Choose two x values and calculate their y values to draw a line.",
      "Compare the steepness of lines by their slopes.",
    ],
    questions: [
      question(
        "What is the slope of y = 3x + 2?",
        ["2", "3", "5"],
        1,
        "The coefficient of x is the slope.",
      ),
      question(
        "At x = 0, y = 2x + 5 equals …",
        ["0", "2", "5"],
        2,
        "Substitute zero for x.",
      ),
      question(
        "When y = 2x, increasing x by 1 increases y by …",
        ["2", "1", "4"],
        0,
        "The slope is two.",
      ),
    ],
  },
];
const courses: Partial<
  Record<string, [string, string, string, string[], number]>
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
};
export function science(grade: string, base: Topic): Topic {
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

export const samples = (grade: string) => [
  science(grade, topics[0]),
  ...topics.slice(1),
  english,
];
