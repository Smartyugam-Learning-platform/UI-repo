import "./home.css";
import { LabDiagram } from "./Learning";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useLesson, useMine, useStore } from "../../src/store/local";
import { today, useTasks, StudyChart } from "./Study";
import { type Attempt, score } from "./Assessment";
import { SubjectCover, subjectArt } from "./Illustrations";
import { I } from "../../src/components/ui";
import { useSpeech } from "../../src/hooks/speech";

const path = (name: string) => "/scholar/" + name;
function useStudy() {
  const course = useLesson("scholar");
  const { ids, topics, select } = course;
  const [completed, save] = useMine<string[]>("completed", []);
  const [resume, remember] = useMine(
    "scholar.resume." + course.config.grade + "." + course.board,
    "",
  );
  const [bookmarks, mark] = useMine<string[]>("bookmarks", []);
  const lessons = ids.flatMap((id) =>
    topics[id].chapters.map((title, index) => {
      const key = topics[id].lessonKeys?.[index] ?? id + "-" + index;
      return { title, index, id, key, done: completed.includes(key) };
    }),
  );
  const go = useNavigate();
  function open(id: number, index: number) {
    select(id, index);
    go(path("lesson"));
  }
  return {
    ...course,
    lessons,
    completed,
    save,
    resume,
    remember,
    bookmarks,
    mark,
    open,
  };
}
type Course = ReturnType<typeof useStudy>;

export function SubjectCards({
  course,
  filter = "",
  showProgress = false,
}: {
  course: Course;
  filter?: string;
  showProgress?: boolean;
}) {
  const { topics, ids, lessons, select } = course;
  const matches = ids.filter((i) =>
    topics[i].name.toLowerCase().includes(filter),
  );
  if (!ids.length)
    return (
      <p className="sc-empty">
        Subjects will appear here when your school publishes them.
      </p>
    );
  if (!matches.length) return null;
  return (
    <div className="sch-books">
      {matches.map((id) => {
        const { name, chapters } = topics[id];
        const total = chapters.length;
        const done = lessons.filter((l) => l.id === id && l.done).length;
        return (
          <Link
            key={id}
            to="/scholar/curriculum"
            onClick={() => select(id)}
            className="sch-book"
            aria-label={
              name +
              (total
                ? ", " + done + " of " + total + " lessons complete"
                : ", no lessons yet") +
              ". Open chapters"
            }
          >
            <SubjectCover art={subjectArt(name)} />
            <div className="sch-caption">
              <h3>{name}</h3>
              <I n="chevron-right" />
              <small>
                {!total
                  ? "No lessons yet"
                  : showProgress
                    ? Math.round((done * 100) / total) + "% complete"
                    : done
                      ? done + " of " + total + " complete"
                      : total + (total === 1 ? " lesson" : " lessons")}
              </small>
            </div>
            {total > 0 && (showProgress || done > 0) && (
              <progress
                value={done}
                max={total}
                aria-label={name + " lessons completed"}
              />
            )}
          </Link>
        );
      })}
    </div>
  );
}
function StudyLinks({ links }: { links: string[][] }) {
  return (
    <div className="sc-links">
      {links.map(([to, icon, name]) => (
        <Link to={path(to)} key={to}>
          <I n={icon} />
          <span>{name}</span>
          <I n="chevron-right" />
        </Link>
      ))}
    </div>
  );
}
export function useTodayTasks() {
  const [tasks, save] = useTasks();
  const date = today();
  const list = tasks.filter((t) => t.date === date);
  const toggle = (id: string) =>
    save(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  return { list, toggle };
}

function Stats({ course }: { course: Course }) {
  const [history] = useMine<Attempt[]>("attempts", []);
  const attempts = history.filter((a) => course.ids.includes(a.topic));
  const answers = attempts.reduce((n, a) => n + a.items.length, 0);
  const correct = attempts.reduce((n, a) => n + score(a), 0);
  const done = course.lessons.filter((l) => l.done).length;
  return (
    <section className="sc-panel sc-stats">
      <h2>Study overview</h2>
      <div className="sc-metrics">
        <div>
          <small>Coverage</small>
          <b>
            {course.lessons.length
              ? Math.round((done / course.lessons.length) * 100) + "%"
              : "—"}
          </b>
          <small>
            {done} of {course.lessons.length}{" "}
            {course.lessons.length === 1 ? "lesson" : "lessons"}
          </small>
        </div>
        <div>
          <small>Accuracy</small>
          <b>{answers ? Math.round((correct / answers) * 100) + "%" : "—"}</b>
          <small>
            {answers
              ? correct + " of " + answers + " correct"
              : "No attempts yet"}
          </small>
        </div>
      </div>
      <h2>Weekly practice</h2>
      <StudyChart attempts={attempts} />
    </section>
  );
}
export function useDashboard() {
  const course = useStudy();
  const { lessons, resume } = course;
  const { profile } = useStore();

  const last = lessons.find((l) => l.key === resume);
  const next =
    last && !last.done
      ? last
      : (lessons.find((l) => l.id === last?.id && !l.done) ??
        lessons.find((l) => !l.done) ??
        last ??
        lessons[0]);
  const started = last || lessons.some((l) => l.done);
  const action = next?.done
    ? "Review lesson"
    : last === next
      ? "Continue learning"
      : started
        ? "Start next lesson"
        : "Start learning";
  const now = new Date();
  const greeting =
    now.getHours() < 12
      ? "Good morning"
      : now.getHours() < 17
        ? "Good afternoon"
        : "Good evening";
  const name = profile.name.trim().split(/\s+/)[0];
  return { course, next, action, now, greeting, name };
}

export function Analytics() {
  const course = useStudy();
  return (
    <section className="sc-stack">
      <div className="sc-pair">
        <Stats course={course} />
        <section className="sc-panel">
          <h2>Review your work</h2>
          <StudyLinks
            links={[
              ["curriculum", "book", "Browse chapters"],
              ["revision", "layers", "Revision cards"],
              ["exams", "journal-check", "Exam history"],
            ]}
          />
        </section>
      </div>
      <h2>Subject progress</h2>
      <SubjectCards course={course} showProgress />
    </section>
  );
}

function SwitchSubject({ course }: { course: Course }) {
  return (
    <label className="sc-select">
      Subject
      <select
        value={course.id}
        onChange={(e) => course.select(Number(e.target.value))}
      >
        {course.ids.map((i) => (
          <option key={i} value={i}>
            {course.topics[i].name}
          </option>
        ))}
      </select>
    </label>
  );
}
export function Subjects() {
  const course = useStudy();
  const { topics, lessons, ids, open, select } = course;
  const [input, query] = useState(""),
    [filter, change] = useState("");
  const term = input.trim().toLowerCase();
  const matches = lessons.filter(
    (l) =>
      (!filter || String(l.id) === filter) &&
      [l.title, topics[l.id].name].join(" ").toLowerCase().includes(term),
  );
  return (
    <section className="sc-stack">
      <div className="sc-heading">
        <h1>My subjects</h1>
        <Link className="sc-link" to={path("curriculum")}>
          Browse curriculum <I n="arrow-right" />
        </Link>
      </div>
      <div className="sc-search">
        <label>
          Search subjects and lessons
          <input
            type="search"
            placeholder="Search by subject or lesson"
            value={input}
            onChange={(e) => query(e.target.value)}
          />
        </label>
        <label>
          Subject
          <select value={filter} onChange={(e) => change(e.target.value)}>
            <option value="">All subjects</option>
            {ids.map((i) => (
              <option key={i} value={i}>
                {topics[i].name}
              </option>
            ))}
          </select>
        </label>
        {(term || filter) && (
          <button
            className="chip"
            onClick={() => {
              query("");
              change("");
            }}
          >
            Clear
          </button>
        )}
      </div>
      {!filter && <SubjectCards course={course} filter={term} />}
      {filter && (
        <Link
          className="sc-link"
          to={path("curriculum")}
          onClick={() => select(Number(filter))}
        >
          View subject chapters <I n="arrow-right" />
        </Link>
      )}
      {!!ids.length && !!(term || filter) && (
        <div className="sc-panel">
          <h2>{term ? "Lesson results" : "Lessons"}</h2>
          {matches.map((l) => (
            <button
              className="sc-row"
              key={l.key}
              onClick={() => open(l.id, l.index)}
            >
              <I n={l.done ? "check-circle-fill" : "file-earmark-text"} />
              <span>
                {l.title}
                <small>{topics[l.id].name}</small>
              </span>
              <I n="chevron-right" />
            </button>
          ))}
          {!matches.length && (
            <p>
              {term
                ? "No matching lessons. Try another search."
                : "No lessons published yet."}
            </p>
          )}
        </div>
      )}
    </section>
  );
}
export function Curriculum() {
  const course = useStudy();
  const { id, subjects, open, lessons, bookmarks } = course;
  const subject = subjects.find((s) => s.id === id);
  return (
    <section className="sc-stack">
      <div className="sc-heading">
        <h1>Chapters</h1>
        {subject && <SwitchSubject course={course} />}
      </div>
      {!subject?.chapters.length && <p>No chapters published yet.</p>}
      <div className="sc-outline" key={id}>
        {subject?.chapters.map((c, i) => {
          const rows = c.topics.flatMap((t) => t.lessons);
          const units = lessons.filter(
            (l) => l.id === id && rows.some((r) => r.index === l.index),
          );
          const done = units.filter((l) => l.done).length;
          const only = units[0];
          if (units.length === 1 && only.title === c.title)
            return (
              <button
                className="sc-chapter"
                key={c.title}
                onClick={() => open(id, only.index)}
              >
                <span>{String(i + 1).padStart(2, "0")}</span>
                {c.title}
                <small>{only.done ? "Complete" : ""}</small>
                {bookmarks.includes(only.key) && <I n="bookmark-fill" />}
                <I n="arrow-right" />
              </button>
            );
          return (
            <details
              key={c.title}
              open={i === 0 || rows.some((r) => r.index === course.chapter)}
            >
              <summary>
                <span>{String(i + 1).padStart(2, "0")}</span>
                {c.title}
                <small>
                  {done} / {rows.length}
                </small>
                <I n="chevron-down" />
              </summary>
              {units.map((l) => (
                <button
                  className="sc-row"
                  key={l.key}
                  onClick={() => open(id, l.index)}
                >
                  <I n={l.done ? "check-circle-fill" : "file-text"} />
                  <span>{l.title}</span>
                  {bookmarks.includes(l.key) && <I n="bookmark-fill" />}
                  <I n="arrow-right" />
                </button>
              ))}
            </details>
          );
        })}
      </div>
    </section>
  );
}

export function Lesson() {
  const course = useStudy();
  const { id, chapter, topics, lessons, remember, resume } = course;
  const current = lessons.find((l) => l.id === id && l.index === chapter)!;
  useEffect(() => {
    if (resume !== current.key) remember(current.key);
  }, [current.key, resume, remember]);
  return (
    <section className="sc-stack">
      <div className="sc-heading sc-lesson-selector">
        <Link className="sc-link" to={path("curriculum")}>
          <I n="arrow-left" />
          {topics[id].name} chapters
        </Link>
        <label className="sc-select">
          Lesson
          <select
            value={chapter}
            onChange={(e) => course.setChapter(Number(e.target.value))}
          >
            {topics[id].chapters.map((title, i) => (
              <option key={i} value={i}>
                {i + 1}. {title}
              </option>
            ))}
          </select>
        </label>
      </div>
      <LessonPage key={current.key} course={course} current={current} />
    </section>
  );
}

function LessonPage({
  course,
  current,
}: {
  course: Course;
  current: Course["lessons"][number];
}) {
  const {
    id,
    chapter,
    setChapter,
    topics,
    completed,
    save,
    bookmarks,
    mark,
    config,
  } = course;
  const { key, title, done } = current;
  const [note, write] = useMine("note." + key, "");
  const { notice } = useStore();
  const go = useNavigate(),
    voice = useSpeech(true, true);
  const topic = topics[id],
    text = topic.text[chapter],
    count = topic.chapters.length;
  const bookmarked = bookmarks.includes(key);
  const sample = !topic.lessonKeys?.[chapter]?.includes("-published-");
  function finish() {
    if (!done) {
      save([...completed, key]);
      notice("Lesson complete. Progress saved.");
    }
    go(path(topic.questions.length ? "practice" : "curriculum"));
  }
  function move(n: number) {
    setChapter(chapter + n);
    window.scrollTo(0, 0);
  }
  return (
    <div className="sc-pair sc-reader">
      <article className="sc-panel sc-reading">
        <header>
          <small>
            Lesson {chapter + 1} of {count}
          </small>
          <button
            className="sc-link"
            aria-pressed={bookmarked}
            onClick={() =>
              mark(
                bookmarked
                  ? bookmarks.filter((k) => k !== key)
                  : [...bookmarks, key],
              )
            }
          >
            <I n={bookmarked ? "bookmark-fill" : "bookmark"} />
            {bookmarked ? "Bookmarked" : "Bookmark"}
          </button>
        </header>
        <h1>{title}</h1>
        <p className="reading">{text}</p>
        {sample && topic.formula && (
          <div className="formula">{topic.formula}</div>
        )}
        {sample && topic.diagram && topic.diagram !== "seed" && (
          <LabDiagram
            mode={topic.diagram}
            v={topic.diagram === "Linear graph" ? 7 : 3}
          />
        )}
        <div className="sc-actions">
          <button
            className="chip"
            onClick={() => (voice.speaking ? voice.stop() : voice.say(text))}
          >
            <I n={voice.speaking ? "stop-circle" : "volume-up"} />
            {voice.speaking ? "Stop reading" : "Read aloud"}
          </button>
          <button className="btn" onClick={finish}>
            {done
              ? topic.questions.length
                ? "Continue to practice"
                : "All chapters"
              : "Mark complete"}
            <I n={done ? "arrow-right" : "check2"} />
          </button>
        </div>
        {voice.status && <small role="status">{voice.status}</small>}
        {voice.speaking && voice.caption && <p>{voice.caption}</p>}
        <nav aria-label="Lesson navigation" className="sc-actions">
          <button
            className="sc-link"
            disabled={!chapter}
            onClick={() => move(-1)}
          >
            <I n="arrow-left" /> Previous
          </button>
          <button
            className="sc-link"
            disabled={chapter + 1 >= count}
            onClick={() => move(1)}
          >
            Next <I n="arrow-right" />
          </button>
        </nav>
      </article>
      <aside className="sc-stack">
        <section className="sc-panel">
          <header>
            <h2>
              <label htmlFor="sc-note">My lesson notes</label>
            </h2>
            <Link to={path("notes")} className="sc-link">
              All notes
            </Link>
          </header>
          <textarea
            id="sc-note"
            value={note}
            rows={4}
            onChange={(e) => write(e.target.value)}
            placeholder="Write down a key idea or a question…"
          />
          <small>Saved automatically on this device</small>
        </section>
        <section className="sc-panel">
          <h2>Lesson tools</h2>
          <StudyLinks
            links={[
              ["tutor", "chat-dots", "Ask the tutor"],
              ["comic", "layout-split", "Illustrated lesson"],
              ["videos", "play-circle", "Video library"],
              ...(config.grade === "9"
                ? [["lab", "bezier2", "Visual lab"]]
                : []),
              ...(topic.questions.length
                ? [["practice", "pencil", "Practise this subject"]]
                : []),
            ]}
          />
        </section>
      </aside>
    </div>
  );
}
