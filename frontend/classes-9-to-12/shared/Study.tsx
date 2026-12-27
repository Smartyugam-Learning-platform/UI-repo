import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useMine, useStore, useLesson } from "../../src/store/local";
import {
  Btn,
  I,
  Panel,
  Empty,
  DictSelect,
  Modal,
} from "../../src/components/ui";
import { Chart } from "../../src/components/Chart";
import type { Attempt } from "./Assessment";
type Task = {
  id: string;
  title: string;
  date: string;
  subject: string;
  priority: string;
  done: boolean;
  exam?: boolean;
};
export function today() {
  const d = new Date();
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0"),
  ].join("-");
}
export function useTasks(areas?: string[]) {
  return useMine<Task[]>(areas ? "neet.tasks" : "tasks", []);
}
const dailyGoals = [
  ["Complete one lesson", "completed", "lesson"],
  ["Finish a practice session", "attempts", "practice"],
  ["Explore a visual experiment", "experiments", "lab"],
  ["Read the illustrated chapter", "storyRead", "comic"],
];
export function useDailyGoals() {
  const { values, profile } = useStore();
  return dailyGoals.map(([title, key, path]) => ({
    title,
    path,
    complete: values[profile.id + ".day." + key] === new Date().toDateString(),
  }));
}
export function StudyChart({ attempts }: { attempts: Attempt[] }) {
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - 6 + i);
    return d;
  });
  const values = days.map(
    (d) =>
      attempts.filter(
        (a) => new Date(a.date).toDateString() === d.toDateString(),
      ).length,
  );
  const total = values.reduce((a, b) => a + b, 0);
  return (
    <div className="study-graph">
      <Chart
        labels={days.map((d) =>
          d.toLocaleDateString("en", { weekday: "short" }),
        )}
        values={values}
        title={
          total +
          " assessment" +
          (total === 1 ? "" : "s") +
          " in the last seven days"
        }
      />
      <div className="graph-targets">
        {days.map((d, i) => {
          const tooltip =
            d.toLocaleDateString("en-GB", { day: "numeric", month: "short" }) +
            " · " +
            values[i] +
            (values[i] === 1 ? " attempt" : " attempts");
          return (
            <button
              key={d.toDateString()}
              type="button"
              aria-label={tooltip}
              onClick={(e) => e.currentTarget.focus()}
            >
              <span aria-hidden="true">{tooltip}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
export function Progress({ w }: { w: "scholar"; page: "missions" }) {
  const goals = useDailyGoals();
  return (
    <section className="stack">
      <div className="kicker">LEARNING RECORD</div>
      <h2>Daily goals</h2>
      <Panel title="Learning goals">
        {goals.map(({ title, complete, path }) => (
          <Link key={path} className="record" to={"/" + w + "/" + path}>
            <I n={complete ? "check-circle-fill" : "circle"} />
            {title}
            <small>{complete ? "Complete" : "Begin"}</small>
          </Link>
        ))}
      </Panel>
      <Btn secondary to="/scholar/achievements">
        View achievements
      </Btn>
    </section>
  );
}
export function Revision() {
  const [params] = useSearchParams();
  const [history] = useMine<Attempt[]>("attempts", []),
    [saved] = useMine<string[]>("savedQuestions", []),
    [card, C] = useState(0),
    [back, B] = useState(false),
    [review, R] = useMine<string[]>("revised", []),
    { topics, id, ids, select } = useLesson("scholar"),
    cards = topics[id].questions,
    weak =
      history.find(
        (a) => a.topic === id && String(a.date) === params.get("attempt"),
      ) ?? history.filter((a) => a.topic === id).at(-1);
  return (
    <div className="stack">
      <div className="sc-heading">
        <h2>Review a subject</h2>
        <label className="sc-select">
          Subject
          <select value={id} onChange={(e) => select(Number(e.target.value))}>
            {ids.map((i) => (
              <option value={i} key={i}>
                {topics[i].name}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="two-grid">
        <Panel title={topics[id].name + " flashcards"}>
          <button
            className={"flashcard " + (back ? "flipped" : "")}
            onClick={() => B(!back)}
          >
            <small>
              Card {card + 1} / {cards.length} · Tap to flip
            </small>
            <strong key={card + String(back)}>
              {back
                ? cards[card % cards.length].why
                : cards[card % cards.length].q}
            </strong>
          </button>
          <button
            className="chip"
            onClick={() => {
              C((card + 1) % cards.length);
              B(false);
            }}
          >
            Next flashcard
          </button>
        </Panel>
        <Panel title="Revision checklist">
          {(saved.length ? saved : cards.map((q) => q.q)).map((q) => (
            <label className="switchrow" key={q}>
              {q}
              <input
                type="checkbox"
                checked={review.includes(q)}
                onChange={() =>
                  R(
                    review.includes(q)
                      ? review.filter((v) => v !== q)
                      : [...review, q],
                  )
                }
              />
            </label>
          ))}
        </Panel>
      </div>
      <Panel title="Recommended revision">
        {weak ? (
          weak.items.some((q, i) => weak.answers[i] !== q.answer) ? (
            weak.items
              .filter((q, i) => weak.answers[i] !== q.answer)
              .map((q) => <p key={q.q}>{q.why}</p>)
          ) : (
            <p>You answered every question correctly. Try another subject.</p>
          )
        ) : (
          <p>Take a practice assessment to get topic recommendations.</p>
        )}
      </Panel>
    </div>
  );
}
export function Planner({ areas }: { areas?: string[] }) {
  const { topics, ids, config } = useLesson("scholar");
  const subjects = areas ?? ids.map((i) => topics[i].name);
  const [params, updateParams] = useSearchParams();
  const newExam = !areas && params.get("new") === "exam";
  const requested = params.get("date");
  const [tasks, S] = useTasks(areas),
    [date, D] = useState(() =>
      !areas &&
      requested &&
      /^\d{4}-\d{2}-\d{2}$/.test(requested) &&
      !Number.isNaN(Date.parse(requested))
        ? requested
        : today(),
    ),
    [edit, E] = useState<Task | null>(() =>
      newExam || (!areas && params.get("new") === "task")
        ? {
            id: crypto.randomUUID(),
            title: "",
            subject: subjects[0],
            date,
            priority: newExam ? "High" : "Normal",
            done: false,
            exam: newExam,
          }
        : null,
    ),
    [remove, X] = useState<Task | null>(null);
  const list = tasks.filter((t) => t.date === date);
  const exams = tasks
    .filter((t) => t.exam && !t.done && t.date >= today())
    .sort((a, b) => a.date.localeCompare(b.date));
  function closeEditor() {
    E(null);
    if (!areas && params.has("new")) updateParams({}, { replace: true });
  }
  function save(e: React.FormEvent) {
    e.preventDefault();
    if (!edit || !edit.title.trim()) return;
    S([
      ...tasks.filter((t) => t.id !== edit.id),
      { ...edit, title: edit.title.trim() },
    ]);
    D(edit.date);
    closeEditor();
  }
  return (
    <div className="stack">
      <div className="row spread">
        {!areas && config.grade === "9" ? (
          <h2>Study plan</h2>
        ) : (
          <h1>Study planner</h1>
        )}
        <div className="row">
          {!areas && (
            <button
              className="chip"
              onClick={() =>
                E({
                  id: crypto.randomUUID(),
                  title: "",
                  subject: subjects[0],
                  date,
                  priority: "High",
                  done: false,
                  exam: true,
                })
              }
            >
              <I n="calendar-plus" /> Add exam
            </button>
          )}
          <button
            className="btn"
            onClick={() =>
              E({
                id: crypto.randomUUID(),
                title: "",
                subject: subjects[0],
                date,
                priority: "Normal",
                done: false,
              })
            }
          >
            <I n="plus-lg" />
            Add task
          </button>
        </div>
      </div>
      <div className="two-grid">
        <Panel title="Choose a study day">
          <label>
            Agenda date
            <input
              type="date"
              value={date}
              onChange={(e) => D(e.target.value || today())}
            />
          </label>
          <div className="calendar-grid">
            {Array.from(
              {
                length: new Date(
                  +date.slice(0, 4),
                  +date.slice(5, 7),
                  0,
                ).getDate(),
              },
              (_, i) => {
                const day = date.slice(0, 8) + String(i + 1).padStart(2, "0");
                return (
                  <button
                    className={"chip " + (day === date ? "selected" : "")}
                    key={i}
                    onClick={() => D(day)}
                  >
                    {i + 1}
                    {tasks.some((t) => t.date === day) ? "•" : ""}
                  </button>
                );
              },
            )}
          </div>
        </Panel>
        <Panel title="Daily agenda">
          {list.length ? (
            list.map((t) => (
              <article className="task-card" key={t.id}>
                <label className="switchrow">
                  {t.title}
                  <input
                    type="checkbox"
                    checked={t.done}
                    onChange={() =>
                      S(
                        tasks.map((x) =>
                          x.id === t.id ? { ...x, done: !x.done } : x,
                        ),
                      )
                    }
                  />
                </label>
                <small>
                  {t.subject} · {t.priority} priority
                </small>
                <div className="tools">
                  <button className="text-button" onClick={() => E({ ...t })}>
                    Edit
                  </button>
                  <button className="text-button" onClick={() => X(t)}>
                    Delete
                  </button>
                </div>
              </article>
            ))
          ) : (
            <Empty>No tasks for this day.</Empty>
          )}
        </Panel>
      </div>
      {!areas && exams.length > 0 && (
        <Panel title="Upcoming exams">
          {exams.map((t) => (
            <button
              type="button"
              className="sc-row"
              key={t.id}
              onClick={() => {
                D(t.date);
                window.scrollTo(0, 0);
              }}
            >
              <I n="calendar-event" />
              {t.title}
              <small>
                {new Date(t.date + "T12:00:00").toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "short",
                })}
              </small>
              <I n="arrow-right" />
            </button>
          ))}
        </Panel>
      )}
      {edit && (
        <Modal
          title={edit.exam ? "Schedule exam" : "Study task"}
          close={closeEditor}
        >
          <form className="stack" onSubmit={save}>
            <label>
              {edit.exam ? "Exam title" : "Task title"}
              <input
                required
                maxLength={90}
                value={edit.title}
                onChange={(e) => E({ ...edit, title: e.target.value })}
              />
            </label>
            <label>
              Date
              <input
                type="date"
                required
                value={edit.date}
                onChange={(e) => E({ ...edit, date: e.target.value })}
              />
            </label>
            <DictSelect
              label="Subject"
              items={subjects}
              value={edit.subject}
              change={(subject) => E({ ...edit, subject })}
            />
            <DictSelect
              label="Priority"
              items={["Normal", "High", "Low"]}
              value={edit.priority}
              change={(priority) => E({ ...edit, priority })}
            />
            {!areas && (
              <label className="switchrow">
                Show in upcoming exams
                <input
                  type="checkbox"
                  checked={!!edit.exam}
                  onChange={(e) => E({ ...edit, exam: e.target.checked })}
                />
              </label>
            )}
            <div className="sc-actions">
              <button type="button" className="chip" onClick={closeEditor}>
                Cancel
              </button>
              <button className="btn" disabled={!edit.title.trim()}>
                {edit.exam ? "Save exam" : "Save task"}
              </button>
            </div>
          </form>
        </Modal>
      )}
      {remove && (
        <Modal title="Delete this study task?" close={() => X(null)}>
          <p>{remove.title}</p>
          <button
            className="btn"
            onClick={() => {
              S(tasks.filter((t) => t.id !== remove.id));
              X(null);
            }}
          >
            Delete task
          </button>
        </Modal>
      )}
    </div>
  );
}
