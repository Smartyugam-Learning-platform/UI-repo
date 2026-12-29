import { NeetBanner } from "../components/NeetBanner";
import { Link } from "react-router-dom";
import { I, Panel, Meter } from "../../../src/components/ui";
import { useMine } from "../../../src/store/local";
import type { Attempt } from "../../shared/Assessment";
import { subjects } from "../data/units";
import { marks, type Course } from "../service";

export function Dashboard({ course }: { course: Course }) {
  const [done] = useMine<string[]>("neet.completed", []);
  const [attempts] = useMine<Attempt[]>("neet.attempts", []);
  const [active] = useMine("neet.activeExam", null);
  const last = attempts.at(-1);
  return (
    <div className="stack">
      <NeetBanner course={course} overview />
      <div className="two-grid">
        <Panel title="Subject preparation">
          {subjects.map((subject) => {
            const units = course.lessons.filter((u) => u.subject === subject);
            const next = units.find((u) => !done.includes(u.id)) ?? units[0];
            return (
              next && (
                <Link
                  className="record neet-subject"
                  data-subject={subject}
                  key={subject}
                  to={"?view=learn&unit=" + next.id}
                >
                  <div className="subject-summary">
                    <Meter
                      label={subject}
                      value={
                        (100 *
                          units.filter((u) => done.includes(u.id)).length) /
                        units.length
                      }
                    />
                    <small>
                      {next.chapter} · {next.title}
                    </small>
                  </div>
                  <I n="arrow-right" />
                </Link>
              )
            );
          })}
        </Panel>
        <Panel title="Practice and review">
          {last ? (
            <p>
              Latest score · {marks(last)} · {last.title}
            </p>
          ) : (
            <p>
              Complete a topic set or mock to start your performance record.
            </p>
          )}
          <Link className="btn" to="?view=mock">
            {active ? "Resume mock" : "Prepare for a mock"}
          </Link>
          <Link className="record" to="?view=previous">
            Previous-year questions <I n="arrow-right" />
          </Link>
          <Link className="record" to="?view=analytics">
            Analyse weak topics <I n="arrow-right" />
          </Link>
          <Link className="record" to="?view=planner">
            Plan a study session <I n="arrow-right" />
          </Link>
        </Panel>
      </div>
    </div>
  );
}
