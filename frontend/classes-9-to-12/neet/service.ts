import type { SeniorGrade } from "../../src/curriculum/config";
import type { AssessmentSet, Attempt } from "../shared/Assessment";
import { tracks } from "./config/tracks";
import { previousPapers, units, type Unit } from "./data/units";

export function getPreparation(grade: SeniorGrade) {
  const track = tracks[grade];
  const lessons = units.filter((unit) => track.levels.includes(unit.grade));
  const previous = previousPapers.filter((q) =>
    lessons.some((u) => u.id === q.unitId),
  );
  return { track, lessons, previous };
}
export type Course = ReturnType<typeof getPreparation>;

export function paper(
  course: Course,
  unit?: Unit,
  single?: number,
  year?: number,
): AssessmentSet {
  const { track, lessons, previous } = course;
  const source = year
    ? previous
        .filter((p) => p.year === year && (!unit || p.unitId === unit.id))
        .map((p) => ({ ...p.question, unitId: p.unitId }))
    : (unit ? [unit] : lessons).flatMap((u) =>
        u.questions
          .slice(0, unit ? undefined : track.exam.perTopic)
          .map((q) => ({ ...q, unitId: u.id })),
      );
  return {
    title: year
      ? "Previous paper · " + year
      : (unit?.title ?? track.name + " mock"),
    items: single != null ? source.slice(single, single + 1) : source,
    marks: track.exam.marks,
    seconds: track.exam.seconds,
    scope: "neet",
    resultsPath: "?view=results",
  };
}

export function breakdown(attempts: Attempt[]) {
  return attempts.flatMap((a) =>
    a.items.map((q, i) => ({
      q,
      answer: a.answers[i],
      correct: q.answer === a.answers[i],
    })),
  );
}
export function marks(a: Attempt) {
  const rules = a.marks ?? { correct: 1, wrong: 0, skipped: 0 };
  const earned = breakdown([a]).reduce(
    (sum, x) =>
      sum +
      (x.correct
        ? rules.correct
        : x.answer == null
          ? rules.skipped
          : rules.wrong),
    0,
  );
  return earned + " / " + a.items.length * rules.correct;
}
