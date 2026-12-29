import { extra, writtenQuestion } from "../../src/curriculum/questions";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import type { Question } from "../../src/data/catalog";
type StudentWorld = "scholar";
import { useMine, useLesson, useStore } from "../../src/store/local";
import {
  Btn,
  I,
  Modal,
  Panel,
  Empty,
  DictSelect,
} from "../../src/components/ui";
import { practicePath } from "./Learning";
export type Marking = { correct: number; wrong: number; skipped: number };
export type AssessmentSet = {
  title: string;
  items: Question[];
  seconds: number;
  marks: Marking;
  scope: string;
  resultsPath: string;
};
export type Attempt = {
  title?: string;
  marks?: Marking;
  topic: number;
  exam: boolean;
  answers: (number | null)[];
  items: Question[];
  date: number;
  seconds: number;
  written?: Record<number, string>;
};
export const score = (a: Attempt) =>
  a.items.filter((q, i) => a.answers[i] === q.answer).length;
type ExamState = {
  schoolItems?: Question[];
  paper?: AssessmentSet;
  deadline: number;
  start: number;
  topic: number;
  answers: (number | null)[];
  review: number[];
  index: number;
  written?: Record<number, string>;
};
export function ExamCentre() {
  const { id, select, topics, ids, examItems } = useLesson("scholar"),
    [active] = useMine<ExamState | null>("activeExam", null),
    [history] = useMine<Attempt[]>("attempts", []);
  return (
    <section className="stack">
      <div className="two-grid">
        <Panel title="Timed mock test">
          {active ? (
            <strong>
              {topics[active.topic]?.name ?? "Previous subject"} · In progress
            </strong>
          ) : (
            <DictSelect
              label="Subject"
              value={topics[id].name}
              items={ids.map((i) => topics[i].name)}
              change={(v) => {
                if (!active) select(ids.find((i) => topics[i].name === v)!);
              }}
            />
          )}
          <p>
            Flag questions to review before you submit. Each correct answer
            earns one mark.
          </p>
          <div className="formula">
            5 minutes{" "}
            <small>
              {active?.schoolItems?.length ??
                (active
                  ? active.topic === 3
                    ? 5
                    : 3
                  : examItems(id).length)}{" "}
              questions · No negative marking
            </small>
          </div>
          {active || examItems(id).length ? (
            <Btn to="/scholar/exam">
              {active ? "Resume examination" : "Start examination"}{" "}
              <I n="arrow-right" />
            </Btn>
          ) : (
            <p>No exam questions yet. Choose another subject.</p>
          )}
        </Panel>
        <Panel title="Test history">
          {history.filter((a) => a.exam).length ? (
            history
              .filter((a) => a.exam)
              .slice(-5)
              .reverse()
              .map((a) => (
                <Link
                  key={a.date}
                  className="sc-row"
                  to={"/scholar/results?attempt=" + a.date}
                  onClick={() => {
                    if (ids.includes(a.topic)) select(a.topic);
                  }}
                >
                  {topics[a.topic]?.name ?? "Previous subject"} · {score(a)} /{" "}
                  {a.items.length} · {new Date(a.date).toLocaleDateString()}
                  <I n="arrow-right" />
                </Link>
              ))
          ) : (
            <Empty>Your submitted examinations will appear here.</Empty>
          )}
        </Panel>
      </div>
    </section>
  );
}
export function Assessment({
  w,
  exam = false,
  session,
}: {
  w: StudentWorld;
  exam?: boolean;
  session?: AssessmentSet;
}) {
  const prefix = session ? session.scope + "." : "";
  const { id, topics, ids, select, examItems } = useLesson(w),
    [stored, Store] = useMine<ExamState | null>(prefix + "activeExam", null),
    [start] = useState(Date.now),
    [idx, Index] = useState(0),
    [answers, A] = useState<(number | null)[]>([]),
    [first, F] = useState<(number | null)[]>([]),
    [hint, H] = useState(false),
    [checked, C] = useState(false),
    [confirm, Confirm] = useState(false),
    [nav, Nav] = useState(false),
    [clock, Clock] = useState(Date.now),
    [attempts, Save] = useMine<Attempt[]>(prefix + "attempts", []),
    [saved, S] = useMine<string[]>(prefix + "savedQuestions", []),
    go = useNavigate(),
    finished = useRef(false),
    [difficulty, D] = useState("Standard");
  const active: ExamState = (exam && stored) || {
      paper: session,
      schoolItems: exam && !session ? examItems(id) : undefined,
      deadline: start + (session?.seconds ?? 300) * 1000,
      start,
      topic: id,
      answers: [],
      review: [],
      index: 0,
    },
    tid = exam ? active.topic : id,
    topic = topics[tid],
    paper = active.paper ?? session,
    // Existing saved exams predate the class-specific extensions.
    fullItems =
      paper?.items ??
      (exam
        ? (active.schoolItems ??
          (tid === 3
            ? [...topic.questions.slice(0, 3), ...extra]
            : topic.questions.slice(0, 3)))
        : topic.questions),
    items = !exam && difficulty === "Quick" ? fullItems.slice(0, 2) : fullItems,
    index = exam ? active.index : idx,
    q = items[index] || items[0],
    all = exam ? active.answers : answers,
    current = all[index],
    remaining = Math.max(0, Math.ceil((active.deadline - clock) / 1000));
  useEffect(() => {
    if (exam && !stored && !finished.current) Store(active);
  }, [exam, stored, Store, active]);
  function finish() {
    if (finished.current) return;
    finished.current = true;
    const final = items.map(
      (_, i) => (exam ? all[i] : (first[i] ?? all[i])) ?? null,
    );
    Save([
      ...attempts,
      {
        title: paper?.title,
        marks: paper?.marks,
        topic: tid,
        exam,
        answers: final,
        written: exam ? active.written : undefined,
        items,
        date: Date.now(),
        seconds: Math.min(
          exam ? (paper?.seconds ?? 300) : 86400,
          Math.round((Date.now() - (exam ? active.start : start)) / 1000),
        ),
      },
    ]);
    if (exam) Store(null);
    go(paper?.resultsPath ?? "/" + w + "/results", { replace: true });
  }
  useEffect(() => {
    if (!exam) return;
    const t = setInterval(() => Clock(Date.now()), 500);
    return () => clearInterval(t);
  }, [exam]);
  useEffect(() => {
    if (exam && remaining === 0) finish();
  });
  function choose(i: number) {
    const a = [...all];
    a[index] = i;
    if (exam) Store({ ...active, answers: a });
    else {
      A(a);
      C(false);
    }
  }
  function shift(n: number) {
    H(false);
    C(false);
    if (exam) Store({ ...active, index: n });
    else Index(n);
  }
  const inPractice = w === "scholar" && !paper && !exam;
  const isSaved = saved.includes(q.q);
  const bookmark = (
    <button
      className={inPractice ? "sc-save" : "chip"}
      aria-pressed={isSaved}
      onClick={() =>
        S(isSaved ? saved.filter((v) => v !== q.q) : [...saved, q.q])
      }
    >
      {inPractice ? (
        <>
          <I n={isSaved ? "bookmark-fill" : "bookmark"} />
          {isSaved ? "Saved" : "Save for revision"}
        </>
      ) : isSaved ? (
        "Remove saved question"
      ) : (
        "Save for revision"
      )}
    </button>
  );
  const navigator = (
    <div className="number-nav">
      {items.map((_, i) => (
        <button
          key={i}
          aria-label={
            "Question " +
            (i + 1) +
            (all[i] != null ? ", answered" : "") +
            (active.review.includes(i) ? ", marked for review" : "")
          }
          className={"chip " + (index === i ? "selected" : "")}
          onClick={() => {
            shift(i);
            Nav(false);
          }}
        >
          {i + 1}
          {all[i] != null ? " ✓" : ""}
          {active.review.includes(i) ? " ⚑" : ""}
        </button>
      ))}
    </div>
  );
  return (
    <section className="stack">
      {!inPractice && (
        <div className="kicker">
          {paper?.title ?? topic?.name.toUpperCase() ?? "Previous subject"} ·
          DEMONSTRATION QUESTIONS
        </div>
      )}
      <div className="row spread">
        {inPractice ? (
          <h2>{idx > 0 || checked ? topic.name : "Practise at your pace"}</h2>
        ) : (
          <h1>
            {exam
              ? "Mock examination"
              : w === "scholar"
                ? "Practice"
                : "Practice workspace"}
          </h1>
        )}
        {exam ? (
          <span className="timer">
            <I n="stopwatch" /> {Math.floor(remaining / 60)}:
            {String(remaining % 60).padStart(2, "0")}
          </span>
        ) : (
          !paper &&
          idx === 0 &&
          !checked && (
            <div className="row sc-sessions">
              {w === "scholar" && (
                <label>
                  Subject
                  <select
                    value={id}
                    onChange={(e) => select(Number(e.target.value))}
                  >
                    {ids.map((i) => (
                      <option value={i} key={i}>
                        {topics[i].name}
                      </option>
                    ))}
                  </select>
                </label>
              )}
              <DictSelect
                label="Session length"
                value={difficulty}
                items={["Standard", "Quick"]}
                change={D}
              />
            </div>
          )
        )}
      </div>
      <progress
        aria-label="Question progress"
        value={index + 1}
        max={items.length}
      />
      <div
        className={
          inPractice ? "assessment-grid sc-practice" : "assessment-grid"
        }
      >
        <article className="panel stack">
          {inPractice ? (
            <div className="sc-question-number">
              <span>
                Question {index + 1} of {items.length}
              </span>
              {bookmark}
            </div>
          ) : (
            <div className="kicker">
              QUESTION {index + 1} OF {items.length}
            </div>
          )}
          <h2>{q.q}</h2>
          <div className="stack">
            {q.accepted && exam ? (
              <label>
                Your written answer
                <input
                  value={active.written?.[index] || ""}
                  onChange={(e) => {
                    const value = e.target.value,
                      a = [...all];
                    a[index] = value.trim()
                      ? q.accepted!.includes(value.trim().toLowerCase())
                        ? q.answer
                        : -1
                      : null;
                    Store({
                      ...active,
                      answers: a,
                      written: { ...active.written, [index]: value },
                    });
                  }}
                />
              </label>
            ) : (
              q.choices.map((v, i) => (
                <button
                  key={v}
                  disabled={!exam && checked && current === q.answer}
                  className={"choice " + (current === i ? "selected" : "")}
                  aria-pressed={current === i}
                  onClick={() => choose(i)}
                >
                  <span className="option-letter">
                    {String.fromCharCode(65 + i)}
                  </span>
                  {v}
                </button>
              ))
            )}
          </div>
          {!exam && checked && (
            <div role="status" className="feedback">
              <p>
                {current === q.answer ? "Correct! " : "Have another look. "}
                {q.why}
              </p>
            </div>
          )}
          {hint && <p className="bubble">{q.why}</p>}
          <div className="tools">
            {exam ? (
              <>
                <button
                  className="chip"
                  disabled={!index}
                  onClick={() => shift(index - 1)}
                >
                  Previous
                </button>
                {index < items.length - 1 && (
                  <button className="btn" onClick={() => shift(index + 1)}>
                    Save and next
                  </button>
                )}
                <button className="chip" onClick={() => Confirm(true)}>
                  Submit exam
                </button>
              </>
            ) : (
              <>
                {!checked || current !== q.answer ? (
                  <button
                    disabled={current == null}
                    className="btn"
                    onClick={() => {
                      if (first[index] == null) {
                        const a = [...first];
                        a[index] = current;
                        F(a);
                      }
                      C(true);
                    }}
                  >
                    Check answer
                  </button>
                ) : (
                  <button
                    className="btn"
                    onClick={() =>
                      index < items.length - 1 ? shift(index + 1) : finish()
                    }
                  >
                    {index === items.length - 1
                      ? "See results"
                      : "Next question"}{" "}
                    <I n="arrow-right" />
                  </button>
                )}
                <button className="chip" onClick={() => H(!hint)}>
                  {hint ? "Hide hint" : "Hint"}
                </button>
              </>
            )}
          </div>
        </article>
        {!inPractice && (
          <aside className="stack">
            <Panel title={exam ? "Question navigator" : "Practice tools"}>
              {exam ? (
                <>
                  <div className="desktop-only">{navigator}</div>
                  <button
                    className="chip mobile-only"
                    onClick={() => Nav(true)}
                  >
                    Open question navigator
                  </button>
                  <button
                    className="chip"
                    onClick={() =>
                      Store({
                        ...active,
                        review: active.review.includes(index)
                          ? active.review.filter((i) => i !== index)
                          : [...active.review, index],
                      })
                    }
                  >
                    {active.review.includes(index)
                      ? "Remove review mark"
                      : "Mark for review"}
                  </button>
                  <small>
                    {all.filter((v) => v != null).length} answered of{" "}
                    {items.length}
                  </small>
                </>
              ) : (
                bookmark
              )}
            </Panel>
          </aside>
        )}
      </div>
      {nav && (
        <Modal close={() => Nav(false)} title="Question navigator">
          {navigator}
        </Modal>
      )}
      {confirm && (
        <Modal title="Submit this examination?" close={() => Confirm(false)}>
          <p>
            {items.length - all.filter((v) => v != null).length} unanswered.
            Submitting saves your marks and closes the attempt.
          </p>
          <div className="tools">
            <button className="btn secondary" onClick={() => Confirm(false)}>
              Keep working
            </button>
            <button className="btn" onClick={finish}>
              Confirm submission
            </button>
          </div>
        </Modal>
      )}
    </section>
  );
}
export function AnswerReview({ a }: { a: Attempt }) {
  return (
    <Panel title="Review your answers">
      {a.items.map((q, i) => (
        <details className="line-item" key={q.q}>
          <summary>
            {a.answers[i] === q.answer ? "✓" : "○"} {q.q}
          </summary>
          <p>
            Your answer:{" "}
            {a.written?.[i] || q.choices[a.answers[i] ?? -1] || "Unanswered"}.
            Correct answer: {q.choices[q.answer]}.
          </p>
          <p>{q.why}</p>
        </details>
      ))}
    </Panel>
  );
}
export function Results({ w }: { w: StudentWorld }) {
  const [params] = useSearchParams();
  const { topics } = useLesson(w),
    [history] = useMine<Attempt[]>("attempts", []),
    a =
      (w === "scholar"
        ? history.find((v) => String(v.date) === params.get("attempt"))
        : undefined) ?? history.at(-1);
  if (!a)
    return (
      <Panel title="Assessment results">
        <Empty>Finish a practice session to see your results.</Empty>
        <Btn to={practicePath(w)}>Start practice</Btn>
      </Panel>
    );
  const correct = score(a),
    blank = a.answers.filter((v) => v == null).length;
  return (
    <div className="stack">
      <div className="kicker">
        {topics[a.topic]?.name ?? "Previous subject"} ·{" "}
        {a.exam ? "MOCK EXAM" : "PRACTICE"}
      </div>
      <h1>{a.exam ? "Exam results" : "Your learning results"}</h1>
      <div className="result-banner">
        <div>
          <h2>
            {correct} / {a.items.length}
          </h2>
          <p>
            {Math.round((correct / a.items.length) * 100)}% accuracy ·{" "}
            {a.seconds}s spent
          </p>
          <small>
            {correct} correct · {a.items.length - correct - blank} incorrect ·{" "}
            {blank} unanswered
          </small>
        </div>
      </div>
      <AnswerReview a={a} />
      <div className="tools">
        <Btn to={"/" + w + "/" + ("revision?attempt=" + a.date)}>
          Review recommended topics
        </Btn>
        <Btn secondary to={"/" + w + "/achievements"}>
          View achievements
        </Btn>
        <Btn secondary to={practicePath(w)}>
          Practise again
        </Btn>
      </div>
    </div>
  );
}
export function BankQuestion({
  q,
  label,
  children,
  scope = "",
  written = false,
}: {
  q: Question;
  label: ReactNode;
  children: ReactNode;
  scope?: string;
  written?: boolean;
}) {
  const [saved, S] = useMine<string[]>(scope + "savedQuestions", []);
  const { notice } = useStore();
  return (
    <Panel>
      <small>{label}</small>
      <h3>{q.q}</h3>
      {written && <WrittenPractice question={q.q} />}
      <details>
        <summary>Model answer</summary>
        <p>
          {q.choices[q.answer] && q.choices[q.answer] + " · "}
          {q.why}
        </p>
      </details>
      <div className="tools">
        <button
          className="chip"
          onClick={() => {
            S(
              saved.includes(q.q)
                ? saved.filter((v) => v !== q.q)
                : [...saved, q.q],
            );
            notice("Saved questions updated.");
          }}
        >
          {saved.includes(q.q) ? "Unsave" : "Save question"}
        </button>
        {children}
      </div>
    </Panel>
  );
}

export function QuestionBank() {
  const [kind, K] = useState("All"),
    [topic, T] = useState("All"),
    [query, Q] = useState(""),
    [only, O] = useState(false),
    [saved] = useMine<string[]>("savedQuestions", []),
    { select, topics, ids } = useLesson("scholar"),
    go = useNavigate();
  const bank = ids.flatMap((i) =>
    topics[i].questions.map((q) => ({ q, i, kind: "Multiple choice" })),
  );
  if (ids.includes(3))
    bank.push(
      { q: extra[1], i: 3, kind: "Short answer" },
      {
        q: writtenQuestion,
        i: 3,
        kind: "Long answer",
      },
    );
  const items = bank.filter(
    ({ q, i, kind: type }) =>
      (kind === "All" || type === kind) &&
      (topic === "All" || topics[i].name === topic) &&
      q.q.toLowerCase().includes(query.toLowerCase()) &&
      (!only || saved.includes(q.q)),
  );
  return (
    <div className="stack">
      <div className="tools">
        <DictSelect
          label="Question type"
          value={kind}
          items={["All", "Multiple choice", "Short answer", "Long answer"]}
          change={K}
        />
        <label>
          Search questions
          <input value={query} onChange={(e) => Q(e.target.value)} />
        </label>
        <DictSelect
          label="Subject"
          items={["All", ...ids.map((i) => topics[i].name)]}
          value={topic}
          change={T}
        />
        <button className="chip" onClick={() => O(!only)}>
          {only ? "Show all" : "Saved only"}
        </button>
      </div>
      {items.map(({ q, i, kind: type }) => (
        <BankQuestion
          key={q.q}
          q={q}
          written={type !== "Multiple choice"}
          label={
            topics[i].name +
            " · " +
            type +
            " · " +
            (type === "Long answer" ? "3 marks" : "1 mark")
          }
        >
          <button
            className="chip"
            onClick={() => {
              select(i);
              go("/scholar/practice");
            }}
          >
            Practise subject
          </button>
        </BankQuestion>
      ))}
      {!items.length && <Empty>No matching questions.</Empty>}
    </div>
  );
}

function WrittenPractice({ question }: { question: string }) {
  const [work, S] = useMine("response." + question, "");
  return (
    <label>
      Your working
      <textarea
        value={work}
        onChange={(e) => S(e.target.value)}
        placeholder="Write your answer, then compare it with the model answer."
      />
    </label>
  );
}
