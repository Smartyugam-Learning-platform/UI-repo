export const worlds = {
  explorers: "Little Explorers",
} as const;
export type World = keyof typeof worlds;
export type StudentWorld = World;
export const pages: Record<World, Record<string, string>> = {
  explorers: {
    home: "Learning village",
    subjects: "Subject adventures",
    map: "Chapter journey",
    lesson: "Lesson workspace",
    tutor: "AI tutor · Momo",
    voice: "Voice learning",
    storybook: "Storybook reader",
    visual: "Visual playground",
    quiz: "Adventure quiz",
    results: "Quiz results",
    rewards: "Castle builder",
    progress: "My progress",
  },
};
export const scholarPages: Record<string, string> = {
  home: "Home",
  subjects: "Subjects",
  notes: "Notes",
  neet: "NEET Preparation",
  lab: "Visual lab",
  missions: "Daily goals",
  curriculum: "Chapters",
  lesson: "Lesson",
  tutor: "AI tutor",
  voice: "Voice learning",
  comic: "Illustrated lessons",
  videos: "Video library",
  questions: "Question bank",
  practice: "Practice",
  exams: "Mock tests",
  exam: "Mock examination",
  results: "Exam results",
  analytics: "Analytics",
  revision: "Revision",
  planner: "Study planner",
  achievements: "Achievements",
};
export const demos = [
  { id: "lkg", name: "Mira", grade: "LKG", world: "explorers" },
  { id: "class3", name: "Leo", grade: "3", world: "explorers" },
  { id: "class5", name: "Anya", grade: "5", world: "explorers" },
] as const;
export const boardNames = ["CBSE", "Tamil Nadu State Board"];
export const gradeName = (s: string) => (/^[0-9]+$/.test(s) ? "Class " + s : s);
export type Question = {
  unitId?: string;
  q: string;
  choices: string[];
  answer: number;
  why: string;
  accepted?: string[];
};
export type Topic = {
  lessonKeys?: string[];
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
export const topics: Topic[] = [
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
    name: "Mathematics",
    place: "Number Island",
    icon: "calculator",
    chapters: [
      "Counting seeds",
      "Making groups",
      "Adding together",
      "Taking away",
      "Repeating patterns",
      "Number challenge",
    ],
    text: [
      "Point to each seed once as you count. The last number tells you how many seeds you have.",
      "Equal groups have the same number of items. Two groups of three contain six items.",
      "Join two groups to find their total. Three seeds and two more make five.",
      "Take two leaves away from five. Three leaves remain.",
      "A pattern repeats a rule. After circle, square, circle, square comes another circle.",
      "Use counting, grouping and patterns to solve the island puzzles.",
    ],
    questions: [
      question(
        "Three seeds and two more make …",
        ["Four", "Five", "Six"],
        1,
        "Count on from three: four, five.",
      ),
      question(
        "What comes after 2, 4, 6?",
        ["7", "10", "8"],
        2,
        "The pattern adds two each time.",
      ),
      question(
        "Five leaves minus two leaves is …",
        ["Three", "Two", "Seven"],
        0,
        "Count back twice from five.",
      ),
    ],
  },
  {
    name: "English",
    place: "Story Forest",
    icon: "book",
    chapters: [
      "Meet the storyteller",
      "Naming words",
      "Action words",
      "Describe a scene",
      "Put events in order",
      "Story challenge",
    ],
    text: [
      "Stories have characters, places and events. Look for who is in the story and where they are.",
      "A noun names a person, place or thing. Garden, Momo and seed are nouns.",
      "A verb describes an action, such as run, read or grow.",
      "Adjectives tell us more about a noun. A tiny green leaf has two describing words.",
      "Use first, next and finally to put events in order.",
      "Retell the little seed story in your own words.",
    ],
    questions: [
      question(
        "Which word names a place?",
        ["Run", "Garden", "Tiny"],
        1,
        "Garden is a noun naming a place.",
      ),
      question(
        "Find the action word.",
        ["Grow", "Leaf", "Blue"],
        0,
        "Grow describes an action.",
      ),
      question(
        "Which word describes a leaf?",
        ["The", "And", "Green"],
        2,
        "Green describes the colour of a leaf.",
      ),
    ],
  },
];
export const scholarSubjects: Topic[] = [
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
export const subjectIds = (world: World) =>
  world === "explorers" ? [0, 1, 2] : [];
export const story = [
  [
    "Beneath the garden",
    "A little seed rests in a pocket of soil. Inside its coat, a tiny plant is waiting.",
  ],
  [
    "A rainy morning",
    "Rain patters on the garden. Water soaks into the soil and softens the seed coat.",
  ],
  [
    "Here comes the sun",
    "Sunshine warms the earth. With water, air and warmth, the seed begins to wake.",
  ],
  [
    "Roots reach down",
    "A small root breaks through the coat. It grows down into the soil to gather water.",
  ],
  [
    "A shoot reaches up",
    "A shoot pushes toward the light. Two green leaves unfold and begin making food.",
  ],
  [
    "A flower opens",
    "At last a bright flower opens. A butterfly visits, and the garden comes alive.",
  ],
];
