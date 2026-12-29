import {
  topics as original,
  scholarSubjects,
  type Topic,
} from "../data/catalog";
import { classes } from "../curriculum/classes";
import { primary } from "../curriculum/primary";
import { english, science } from "../curriculum/discovery";
type Unit = {
  grade: string;
  subject: string;
  chapter: string;
  title: string;
  concept: string;
  rule: string;
  questions: Topic["questions"];
};
const units = Object.values(
  import.meta.glob<Unit[]>("../../*/neet/data/units.ts", {
    eager: true,
    import: "units",
  }),
).flat();
import { extra } from "../curriculum/questions";

import type { Grade } from "../curriculum/config";
type Selection = { grade: Grade; board: string };
type Chapter = {
  title: string;
  topics: {
    name: string;
    lessons: { title: string; text: string; index: number }[];
  }[];
};

export function outline(subject: Topic, groups?: string[]): Chapter[] {
  const chapters = new Map<string, Chapter>();
  subject.chapters.forEach((title, index) => {
    const group = groups?.[index] ?? title;
    if (!chapters.has(group)) chapters.set(group, { title: group, topics: [] });
    chapters.get(group)!.topics.push({
      name: title,
      lessons: [{ title, text: subject.text[index], index }],
    });
  });
  return [...chapters.values()];
}

// Both board choices use the same sample material pending verified curricula.
// Keep subject indexes stable for existing notes, attempts and family reports.
export function getCurriculum({ grade, board }: Selection) {
  const config = classes.find((c) => c.grade === grade);
  if (!config) throw new Error("This class is unavailable.");
  const topics =
    config.world === "scholar"
      ? [...original, ...scholarSubjects]
      : original.map((subject, i) => primary(grade, subject, i));
  const groups: Record<number, string[]> = {};
  if (config.world === "scholar") {
    topics[0] = science(config.grade, {
      ...original[0],
      icon: "flask",
      place: "Science",
    });
    // Senior sample lessons use the same subject slots as the school catalogue.
    const motion = config.grade === "9";
    const sample = topics[0];
    topics[0] = {
      ...sample,
      chapters: [
        ...(motion ? [sample.chapters.at(-1)!] : []),
        "Planning an experiment",
        "Interpreting data",
        "Measurement uncertainty",
      ],
      text: [
        ...(motion ? [sample.text.at(-1)!] : []),
        "To study how light affects the rate of photosynthesis, change the light intensity and measure the oxygen produced per minute. Keep temperature, plant size and carbon dioxide concentration constant.",
        "In a controlled trial, oxygen output rises from 4 mL to 6 mL per minute. Divide the increase by the original rate and multiply by 100. The rate rose by 50%.",
        "Repeated measurements help estimate random variation. For readings of 4.8, 5.0 and 5.2 mL, the mean is 5.0 mL. Repeating the trial cannot correct a measuring cylinder with a faulty scale.",
      ],
      questions: [
        ...(motion ? [sample.questions[0]] : []),
        {
          q: "In a test of the effect of light on photosynthesis, which variable should you change?",
          choices: ["Light intensity", "Plant size", "Water temperature"],
          answer: 0,
          why: "Change the independent variable, light intensity. Keep the other conditions constant.",
        },
        {
          q: "A rate rises from 4 to 6 mL per minute. What is the percentage increase?",
          choices: ["20%", "50%", "150%"],
          answer: 1,
          why: "The increase of 2 divided by the original 4 gives 0.5, or 50%.",
        },
        {
          q: "Which error can remain after many repeated trials?",
          choices: [
            "Random fluctuations",
            "Rounding in a single reading",
            "A consistent calibration error",
          ],
          answer: 2,
          why: "A faulty scale can shift every measurement in the same direction.",
        },
      ],
    };
    topics[2] = english;
    topics[3] = {
      ...topics[3],
      diagram: "Electric circuit",
      formula: "V = I × R",
    };
    topics[4] = {
      ...topics[4],
      diagram: "Linear graph",
      formula: "y = mx + c",
    };
    if (config.neet) {
      for (const [i, name, icon] of [
        [3, "Physics", "lightning-charge"],
        [5, "Chemistry", "flask"],
        [6, "Biology", "diagram-3"],
      ] as const) {
        const content = units.filter(
          (u) => u.grade === config.grade && u.subject === name,
        );
        const base = i === 3 ? topics[i] : undefined;
        groups[i] = [
          ...(base?.chapters.map(() => "Electricity") ?? []),
          ...content.map((u) => u.chapter),
        ];
        topics[i] = {
          name,
          icon,
          place: name,
          chapters: [...(base?.chapters ?? []), ...content.map((u) => u.title)],
          text: [
            ...(base?.text ?? []),
            ...content.map((u) => u.concept + " " + u.rule),
          ],
          questions: [
            ...(base?.questions ?? []),
            ...content.flatMap((u) => u.questions),
          ],
        };
      }
    }
  }
  return {
    board,
    config,
    stream: config.stream,
    ids: config.subjects,
    topics,
    examItems: (id: number) =>
      id === 3 ? [...topics[id].questions, ...extra] : topics[id].questions,
    subjects: config.subjects
      .filter((id) => topics[id])
      .map((id) => ({
        id,
        name: topics[id].name,
        chapters: outline(topics[id], groups[id]),
      })),
  };
}
