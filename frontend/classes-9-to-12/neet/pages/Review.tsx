import { Link } from "react-router-dom";
import { useMine } from "../../../src/store/local";
import { Empty, Meter, Panel } from "../../../src/components/ui";
import { AnswerReview, score, type Attempt } from "../../shared/Assessment";
import { StudyChart } from "../../shared/Study";
import { breakdown, marks, type Course } from "../service";

export function Review({
  course,
  view,
  date,
}: {
  course: Course;
  view: string;
  date: number;
}) {
  const [attempts] = useMine<Attempt[]>("neet.attempts", []);
  const [notes, save] = useMine<Record<string, string>>("neet.mistakes", {});
  const current = attempts.find((a) => a.date === date) ?? attempts.at(-1);
  if (!current)
    return (
      <Panel title="No NEET attempts yet">
        <Empty>
          Submit your first practice set or mock to start reviewing results.
        </Empty>
        <Link className="btn" to="?view=bank">
          Open question bank
        </Link>
      </Panel>
    );
  if (view === "results")
    return (
      <div className="stack">
        <h1>Examination and practice results</h1>
        <div className="two-grid">
          <Panel title={current.title}>
            <h2>{marks(current)} marks</h2>
            <p>
              {score(current)} of {current.items.length} correct ·{" "}
              {current.seconds}s spent
            </p>
            <Link className="text-button" to="?view=analytics">
              Analyse performance
            </Link>
            <Link className="text-button" to="?view=mistakes">
              Review mistakes
            </Link>
          </Panel>
          <Panel title="Attempt history">
            {attempts
              .slice()
              .reverse()
              .map((a) => (
                <Link
                  className="record"
                  key={a.date}
                  to={"?view=results&date=" + a.date}
                >
                  {a.title} · {marks(a)}{" "}
                  <small>{new Date(a.date).toLocaleString()}</small>
                </Link>
              ))}
          </Panel>
        </div>
        <AnswerReview a={current} />
      </div>
    );
  const answers = breakdown(attempts);
  const missed = new Map(
    answers.filter((a) => !a.correct).map((a) => [a.q.q, a]),
  );
  if (view === "mistakes")
    return (
      <section className="stack">
        <h1>Mistake notebook</h1>
        <p>
          Review missed and skipped questions. Your reflections stay in this
          browser.
        </p>
        {!missed.size && <Empty>No mistakes recorded.</Empty>}
        {[...missed.values()].map(({ q, answer }) => (
          <Panel title={q.q} key={q.q}>
            <p>Your response · {q.choices[answer ?? -1] ?? "Skipped"}</p>
            <p>
              Correct answer · {q.choices[q.answer]} · {q.why}
            </p>
            <label>
              What will you check next time?
              <textarea
                value={notes[q.q] ?? ""}
                onChange={(e) => save({ ...notes, [q.q]: e.target.value })}
              />
            </label>
            <Link
              className="text-button"
              to={"?view=practice&unit=" + q.unitId}
            >
              Retry topic
            </Link>
          </Panel>
        ))}
      </section>
    );
  const topics = course.lessons
    .map((u) => {
      const items = answers.filter((a) => a.q.unitId === u.id);
      return {
        u,
        total: items.length,
        correct: items.filter((a) => a.correct).length,
      };
    })
    .filter((t) => t.total)
    .sort((a, b) => a.correct / a.total - b.correct / b.total);
  return (
    <section className="stack">
      <h1>Performance analytics</h1>
      <div className="two-grid">
        <Panel title="Practice activity">
          <p>
            {attempts.length} sessions ·{" "}
            {answers.filter((a) => a.correct).length} of {answers.length}{" "}
            correct
          </p>
          <StudyChart attempts={attempts} />
        </Panel>
        <Panel title="Weak topics">
          <p>
            Attempted topics below 70% accuracy, including skipped questions.
          </p>
          {topics.every((t) => t.correct / t.total >= 0.7) && (
            <Empty>No topics below 70%.</Empty>
          )}
          {topics
            .filter((t) => t.correct / t.total < 0.7)
            .map(({ u, correct, total }) => (
              <Link
                className="record"
                key={u.id}
                to={"?view=revision&unit=" + u.id}
              >
                {u.title} · {correct}/{total}
                <small>Revise</small>
              </Link>
            ))}
        </Panel>
      </div>
      <Panel title="Accuracy by topic">
        {topics.map(({ u, total, correct }) => (
          <Meter
            key={u.id}
            label={
              u.subject + " · " + u.title + " (" + correct + "/" + total + ")"
            }
            value={(100 * correct) / total}
          />
        ))}
      </Panel>
    </section>
  );
}
