import { useState } from "react";
import { Link } from "react-router-dom";
import { I } from "../../src/components/ui";
import {
  ActivityGuide,
  ActivityHeader,
  useStudio,
  day,
  count,
  toggle,
  Guide,
  Heading,
  Meter,
  ReturnLink,
  type Score,
} from "./Studio";
import { Cards } from "./Cards";
import type { Item } from "./catalogue";

export function Goals() {
  const { goals, book, next, all, lesson, url, path } = useStudio();
  const illustrated =
    lesson?.panels?.length && !book.read.includes(lesson.id)
      ? lesson
      : (all.find((l) => l.panels?.length && !book.read.includes(l.id)) ??
        (lesson?.panels?.length ? lesson : all.find((l) => l.panels?.length)));
  const tasks = [
    ["lesson", "Complete a lesson", "book", url("lesson", next ?? lesson)],
    ["practice", "Finish practice", "pencil-square", url("practice", lesson)],
    ["lab", "Explore an experiment", "flask", url("lab", lesson)],
    [
      "comic",
      "Read an illustrated chapter",
      "images",
      illustrated ? url("comic", illustrated) : "",
    ],
  ] as const;
  return (
    <section className="ds-card ds-goals">
      <div className="ds-between">
        <h2>
          <Link to={path("missions")}>Today’s goals</Link>
        </h2>
        <strong>{goals.length} / 4</strong>
      </div>
      <Meter value={goals.length} total={4} />
      {tasks.map(([key, label, icon, to]) => {
        const complete = goals.includes(key);
        return to ? (
          <Link to={to} key={key} className={complete ? "ds-done" : ""}>
            <I n={icon} />
            {label}
            <I n={complete ? "check-circle-fill" : "circle"} />
            <b className="sr-only">{complete ? "Complete" : "Incomplete"}</b>
          </Link>
        ) : (
          <small key={key}>No illustrated chapters available</small>
        );
      })}
    </section>
  );
}
export function DailyGoals() {
  const { path } = useStudio();
  return (
    <>
      <Heading
        title="Daily goals"
        sub={new Date().toLocaleDateString(undefined, {
          weekday: "long",
          month: "short",
          day: "numeric",
        })}
      />
      <div className="ds-split">
        <Goals />
        <Week />
      </div>
      <Link className="ds-link" to={path("achievements")}>
        View achievements
        <I n="arrow-right" />
      </Link>
    </>
  );
}
export function Week({ details = true }: { details?: boolean }) {
  const { book, path } = useStudio();
  const [selected, setSelected] = useState(6);
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - 6 + i);
    return {
      label: d.toLocaleDateString("en", { weekday: "short" }),
      date: d.toLocaleDateString("en", { month: "short", day: "numeric" }),
      n: book.history.filter((r) => r.date === day(d)).length,
    };
  });
  const max = Math.max(1, ...days.map((d) => d.n)),
    total = days.reduce((n, d) => n + d.n, 0);
  return (
    <section className="ds-card ds-stack">
      <div className="ds-between">
        <h2>Weekly progress</h2>
        {details && (
          <Link className="ds-link" to={path("progress")}>
            View details
            <I n="arrow-right" />
          </Link>
        )}
      </div>
      <p>
        {total
          ? total +
            " practice " +
            (total === 1 ? "session" : "sessions") +
            " in 7 days"
          : "No practice sessions in the last 7 days."}
      </p>
      <div className="ds-chart">
        {days.map(({ date, label, n }, i) => (
          <button
            key={date}
            aria-label={date + ", " + n + " attempts"}
            aria-pressed={selected === i}
            onFocus={() => setSelected(i)}
            onPointerEnter={() => setSelected(i)}
            onClick={() => setSelected(i)}
          >
            <span>
              <b style={{ height: (100 * n) / max + "%" }} />
            </span>
            {label}
          </button>
        ))}
      </div>
      <small role="status">
        {days[selected].date} · {days[selected].n}{" "}
        {days[selected].n === 1 ? "attempt" : "attempts"}
      </small>
      {!total && (
        <Link className="ds-link" to={path("practice")}>
          Start practice
          <I n="arrow-right" />
        </Link>
      )}
    </section>
  );
}

export function Practice() {
  const { subject, params, lesson } = useStudio();
  const items = [...(subject.questions ?? [])].sort((a, b) =>
    lesson
      ? Number(b.unitId === lesson.id) - Number(a.unitId === lesson.id)
      : 0,
  );
  return (
    <Quiz
      key={JSON.stringify([subject.id, items])}
      items={items}
      quick={params.has("quick")}
    />
  );
}
function Quiz({ items, quick }: { items: Item[]; quick: boolean }) {
  const { subject, lesson, url, book, go, path, update } = useStudio();
  const [short, setShort] = useState(quick),
    [index, setIndex] = useState(0),
    [selected, pick] = useState(-1),
    [hint, setHint] = useState(false);
  const [answers, record] = useState<Score["items"]>([]),
    [checked, check] = useState(false);
  const [started] = useState(() => Date.now()),
    [attempt] = useState(() => crypto.randomUUID());
  const n = short ? Math.min(items.length, 2) : items.length;
  if (!n)
    return (
      <>
        <ReturnLink />
        <Heading title={subject.name + " practice"} />
        <p>No questions are available for this subject yet.</p>
        <Link className="ds-link" to={path("subjects")}>
          Browse subjects <I n="arrow-right" />
        </Link>
      </>
    );
  const item = items[index],
    correct = selected === item.answer,
    saved = book.revision.includes(item.id);
  function submit() {
    if (!checked) {
      check(true);
      if (answers.length === index)
        record([
          ...answers,
          {
            q: item.q,
            why: item.why,
            correct: item.choices[item.answer],
            chosen: item.choices[selected],
            ok: correct,
          },
        ]);
      return;
    }
    if (index + 1 < n) {
      setIndex(index + 1);
      check(false);
      pick(-1);
      setHint(false);
      return;
    }
    if (!book.history.some((h) => h.id === attempt)) {
      const score = {
        id: attempt,
        date: day(),
        subject: subject.name,
        seconds: Math.max(1, Math.round((Date.now() - started) / 1000)),
        items: answers,
      };
      update({ history: [score, ...book.history] }, "practice");
    }
    go(url("results", lesson), { replace: true });
  }
  return (
    <>
      <ActivityHeader
        title={subject.name + " practice"}
        topic={
          items[0].unitId && items[0].unitId === lesson?.id
            ? "Starting with " + lesson.title
            : "Subject review"
        }
      >
        <label className="ds-select">
          <span className="sr-only">Session length</span>
          <select
            disabled={!!answers.length}
            value={short ? "quick" : "standard"}
            onChange={(e) => setShort(e.target.value === "quick")}
          >
            <option value="standard">Standard · {items.length}</option>
            <option value="quick">Quick · {Math.min(2, items.length)}</option>
          </select>
        </label>
      </ActivityHeader>
      <section className="ds-sheet ds-practice">
        <ActivityGuide
          mood={
            checked
              ? correct
                ? "celebrating"
                : "encouraging"
              : hint
                ? "thinking"
                : "happy"
          }
        >
          <div role="status">
            <strong>
              {checked
                ? correct
                  ? "That’s right!"
                  : "Try once more"
                : hint
                  ? "A hint from Momo"
                  : "Take your time"}
            </strong>
            <p>
              {checked
                ? item.why
                : hint
                  ? (item.hint ?? item.why)
                  : "Choose one answer. Your first try counts towards your score."}
            </p>
          </div>
        </ActivityGuide>
        <div className="ds-quiz">
          <div className="ds-quiz-top">
            <div className="ds-between">
              <strong>
                Question {index + 1} of {n}
              </strong>
              <button
                className="ds-link"
                aria-pressed={saved}
                onClick={() =>
                  update({ revision: toggle(book.revision, item.id) })
                }
              >
                <I n={saved ? "bookmark-fill" : "bookmark"} />
                {saved ? "Remove saved question" : "Save for revision"}
              </button>
            </div>
            <Meter value={index + (checked && correct ? 1 : 0)} total={n} />
          </div>
          <h2>{item.q}</h2>
          <div className="ds-options">
            {item.choices.map((choice, i) => (
              <button
                key={i}
                disabled={checked && correct}
                aria-pressed={selected === i}
                onClick={() => {
                  pick(i);
                  check(false);
                }}
              >
                <span>{String.fromCharCode(65 + i)}</span>
                {choice}
              </button>
            ))}
          </div>
          <div className="ds-between ds-quiz-bottom">
            <button
              className="ds-link"
              disabled={checked}
              aria-expanded={hint}
              onClick={() => setHint(!hint)}
            >
              <I n="lightbulb" />
              {hint ? "Hide hint" : "Hint"}
            </button>
            <button
              className="ds-btn"
              disabled={selected < 0 || (checked && !correct)}
              onClick={submit}
            >
              {checked && correct
                ? index + 1 === n
                  ? "See results"
                  : "Next question"
                : "Check answer"}
              <I n="arrow-right" />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
const correctCount = (s: Score) => s.items.filter((i) => i.ok).length;
export function Results() {
  const { book, path, url, lesson } = useStudio(),
    r = book.history[0];
  if (!r)
    return (
      <>
        <Heading title="Practice results" />
        <Link className="ds-btn" to={path("practice")}>
          Start practice
        </Link>
      </>
    );
  return (
    <>
      <Heading title={r.subject + " results"} />
      <section className="ds-card ds-stack">
        <div className="ds-coach">
          <Guide mood="celebrating" />
          <div>
            <h2>
              {correctCount(r)} of {r.items.length} correct
            </h2>
            <p>
              First answers · {Math.floor(r.seconds / 60)} min {r.seconds % 60}{" "}
              sec
            </p>
          </div>
        </div>
        {r.items.map((i, index) => (
          <article key={index} className="ds-topline">
            <strong>{i.q}</strong>
            <p>
              {i.ok ? "Correct" : "You chose " + i.chosen + " · Correct answer"}{" "}
              · {i.correct}
            </p>
            <small>{i.why}</small>
          </article>
        ))}
      </section>
      <div className="ds-actions">
        <Link className="ds-btn" to={url("practice", lesson)}>
          Practise again
          <I n="arrow-right" />
        </Link>
        <Link className="ds-btn ds-light" to={path("missions")}>
          View daily goals
        </Link>
        <Link className="ds-link" to={path("achievements")}>
          View achievements
        </Link>
      </div>
    </>
  );
}
export function Progress() {
  const {
    book,
    all,
    list,
    path,
    open,
    start,
    startLabel,
    next,
    update,
    params,
  } = useStudio();
  const showSaved = params.get("view") === "saved";
  const attempts = book.history,
    questions = attempts.flatMap((r) => r.items),
    saved = all.filter((l) => book.saved.includes(l.id)),
    revision = list
      .flatMap((s) => s.questions ?? [])
      .filter((q) => book.revision.includes(q.id));
  return (
    <>
      <Heading
        title={showSaved ? "Saved for revision" : "Progress and revision"}
      >
        <Link className="ds-link" to={path("achievements")}>
          <I n="trophy" />
          Achievements
        </Link>
      </Heading>
      <nav className="ds-progress-tabs" aria-label="Progress and revision">
        <Link
          aria-current={!showSaved ? "page" : undefined}
          to={path("progress")}
        >
          <I n="bar-chart" />
          Progress
        </Link>
        <Link
          aria-current={showSaved ? "page" : undefined}
          to={path("progress") + "?view=saved"}
        >
          <I n="bookmark-star" />
          Saved for revision ({saved.length + revision.length})
        </Link>
      </nav>
      {showSaved ? (
        <section className="ds-card ds-stack">
          <h2>
            {saved.length} {saved.length === 1 ? "lesson" : "lessons"} ·{" "}
            {revision.length} {revision.length === 1 ? "question" : "questions"}
          </h2>
          {!(saved.length + revision.length) && (
            <p>
              Bookmark a lesson or save a question during practice to revisit it
              here.
            </p>
          )}
          {saved.map((l) => (
            <button className="ds-link" key={l.id} onClick={() => open(l)}>
              <I n="bookmark-fill" />
              {l.title}
            </button>
          ))}
          {revision.map((q) => (
            <div key={q.id} className="ds-topline">
              <strong>{q.q}</strong>
              <p>
                {q.choices[q.answer]} · {q.why}
              </p>
              <button
                className="ds-link"
                onClick={() =>
                  update({ revision: toggle(book.revision, q.id) })
                }
              >
                Remove saved question
              </button>
            </div>
          ))}
        </section>
      ) : (
        <>
          <div className="ds-split">
            <section className="ds-card ds-stack">
              <h2>Your learning</h2>
              <div className="ds-stats">
                {[
                  [
                    list.reduce((a, s) => a + count(s, book.done), 0) +
                      " / " +
                      all.length,
                    "Lessons",
                  ],
                  [attempts.length, "Attempts"],
                  [
                    questions.length
                      ? Math.round(
                          (100 * questions.filter((i) => i.ok).length) /
                            questions.length,
                        ) + "%"
                      : "—",
                    "Accuracy",
                  ],
                ].map(([n, label]) => (
                  <div key={label}>
                    <strong>{n}</strong>
                    <small>{label}</small>
                  </div>
                ))}
              </div>
              {next && <p>Up next · {next.title}</p>}
              <button className="ds-btn" onClick={start}>
                {startLabel}
                <I n="arrow-right" />
              </button>
              {attempts.slice(0, 3).map((a) => (
                <p key={a.id}>
                  {a.subject} · {a.date} · {correctCount(a)} / {a.items.length}{" "}
                  correct
                </p>
              ))}
            </section>
            <Week details={false} />
          </div>
          <div className="ds-between">
            <h2>Subject progress</h2>
            <Link className="ds-link" to={path("subjects")}>
              Browse chapters
              <I n="arrow-right" />
            </Link>
          </div>
          <Cards subjects={list} />
        </>
      )}
    </>
  );
}
export function Achievements() {
  const { book, path } = useStudio();
  const milestones: [string, number, number][] = [
    ["Complete your first lesson", book.done.length, 1],
    ["Finish six lessons", book.done.length, 6],
    ["Learn across three subjects", book.visited.length, 3],
    ["Read an illustrated chapter", book.read.length, 1],
    ["Complete two visual lessons", book.labs.length, 2],
    ["Finish three practice sets", book.history.length, 3],
    [
      "Score a perfect set",
      book.history.filter((a) => correctCount(a) === a.items.length).length,
      1,
    ],
  ];
  const remaining = milestones.filter(([, n, total]) => n < total);
  return (
    <>
      <Heading
        title="Achievements"
        sub={7 - remaining.length + " of 7 unlocked"}
      />
      <div className="ds-card ds-coach">
        <Guide mood="happy" />
        <h3>
          {remaining.length
            ? "Next goal · " + remaining[0][0]
            : "You’ve reached all seven milestones!"}
        </h3>
      </div>
      <div className="ds-pair">
        {milestones.map(([label, n, total]) => (
          <div className="ds-card ds-stack" key={label}>
            <div className="ds-between">
              <strong>
                <I n={n >= total ? "trophy-fill" : "lock"} /> {label}
              </strong>
              <small>
                {Math.min(n, total)} / {total}
              </small>
            </div>
            <Meter value={Math.min(n, total)} total={total} />
          </div>
        ))}
      </div>
      <Link className="ds-link" to={path("progress")}>
        Progress and revision
        <I n="arrow-right" />
      </Link>
    </>
  );
}
