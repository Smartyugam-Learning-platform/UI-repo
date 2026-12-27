import { Link } from "react-router-dom";
import { useState } from "react";
import { useMine } from "../../../src/store/local";
import { Panel, I } from "../../../src/components/ui";
import { Tutor } from "../../shared/Learning";
import { TopicLinks, TopicPicker } from "../components/Topics";
import type { Unit } from "../data/units";

export function Learn({
  lessons,
  unit,
  view,
}: {
  lessons: Unit[];
  unit: Unit;
  view: string;
}) {
  const [done, save] = useMine<string[]>("neet.completed", []);
  const [revealed, show] = useState(false);
  const revision = view === "revision";
  const options = <TopicPicker lessons={lessons} unit={unit} />;
  if (view === "doubt")
    return (
      <div className="stack">
        {options}
        <Tutor
          w="scholar"
          material={{
            name: unit.subject,
            place: unit.id,
            icon: "book",
            chapters: [unit.title],
            text: [unit.concept + " " + unit.rule],
            questions: unit.questions,
          }}
        />
      </div>
    );
  const subjectUnits = lessons.filter((u) => u.subject === unit.subject);
  const chapters = [...new Set(subjectUnits.map((u) => u.chapter))];
  return (
    <section className="stack">
      <h1>
        {revision
          ? "Formula and concept revision"
          : unit.subject + " preparation"}
      </h1>
      {options}
      <div className="lesson-grid">
        <Panel title={unit.title}>
          <small>
            Class {unit.grade} · {unit.chapter}
          </small>
          {revision && !revealed ? (
            <button className="flashcard" onClick={() => show(true)}>
              Recall the key relationship for {unit.title.toLowerCase()}. Select
              to reveal.
            </button>
          ) : (
            <>
              <p className="reading">{unit.concept}</p>
              <div className="formula">{unit.rule}</div>
              {revision && (
                <button className="chip" onClick={() => show(false)}>
                  Hide explanation
                </button>
              )}
            </>
          )}
          {!revision && (
            <button
              className="chip"
              disabled={done.includes(unit.id)}
              onClick={() => save([...done, unit.id])}
            >
              {done.includes(unit.id) ? "Lesson completed" : "Mark complete"}
            </button>
          )}
          <TopicLinks unit={unit} />
        </Panel>
        <Panel title="Chapters">
          {chapters.map((chapter) => (
            <div key={chapter}>
              <h3>{chapter}</h3>
              {subjectUnits
                .filter((u) => u.chapter === chapter)
                .map((u) => (
                  <Link
                    className={"record " + (u.id === unit.id ? "selected" : "")}
                    key={u.id}
                    to={"?view=" + view + "&unit=" + u.id}
                  >
                    <I n={done.includes(u.id) ? "check-circle" : "journal"} />{" "}
                    {u.title}
                  </Link>
                ))}
            </div>
          ))}
        </Panel>
      </div>
    </section>
  );
}
