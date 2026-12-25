import { Link } from "react-router-dom";
import { I } from "../../src/components/ui";
import { Cards } from "./Cards";
import { Landscape } from "./Art";
import { useStudio, count, Guide, Heading, Meter } from "./Studio";
import type { Subject } from "./catalogue";
import { Goals, Week } from "./Practice";

export function LessonRows({ lessons }: { lessons: Subject["lessons"] }) {
  const { book, open, lesson } = useStudio();
  return (
    <div className="ds-rows">
      {lessons.map((l, i) => (
        <button
          onClick={() => open(l)}
          key={l.id}
          aria-current={
            lesson === l && book.current === l.id ? "step" : undefined
          }
        >
          <span>{String(i + 1).padStart(2, "0")}</span>
          {l.title}
          <I
            n={book.done.includes(l.id) ? "check-circle-fill" : "chevron-right"}
          />
          {book.done.includes(l.id) && <b className="sr-only">Completed</b>}
        </button>
      ))}
    </div>
  );
}
export function Outline({ subject }: { subject: Subject }) {
  return subject.lessons.length ? (
    <details className="ds-card ds-outline" open>
      <summary>
        Chapter outline{" "}
        <small>
          {subject.lessons.length}{" "}
          {subject.lessons.length === 1 ? "lesson" : "lessons"}
        </small>
      </summary>
      <LessonRows lessons={subject.lessons} />
    </details>
  ) : (
    <p>No lessons have been published in this subject yet.</p>
  );
}
export function Dashboard() {
  const {
    profile,
    book,
    subject,
    all,
    list,
    next,
    startLabel,
    start,
    path,
    url,
    owner,
    open,
    lesson,
    current,
    browse,
  } = useStudio();
  const first = !book.done.length && !current;
  const suggestions = all.filter(
    (l) => !book.done.includes(l.id) && l !== next,
  );
  const recommended = list
    .map((s) => suggestions.find((l) => s.lessons.includes(l)))
    .filter((l) => !!l)
    .slice(0, 3);
  return (
    <>
      <Heading
        title={
          (first ? "Hello, " : "Welcome back, ") +
          profile.name.split(" ")[0] +
          "!"
        }
      >
        <Link className="ds-btn ds-light" to={url("tutor", next ?? lesson)}>
          <I n="chat-dots" />
          Ask Momo
        </Link>
      </Heading>
      <div className="ds-split ds-dashboard">
        <section className="ds-hero">
          <Landscape />
          <div className="ds-intro">
            <div className="ds-kicker">
              <I n={first ? "stars" : "bookmark-star"} />{" "}
              {first
                ? "Learn with Momo"
                : next
                  ? owner(next).name
                  : "All lessons complete"}
            </div>
            <h2>
              {first
                ? "What will you discover today?"
                : (next?.title ?? "Ready for a recap?")}
            </h2>
            <p>
              {first
                ? "Choose a subject to start your first lesson."
                : next
                  ? next.id === book.current
                    ? "Pick up where you left off."
                    : "Your next lesson is ready."
                  : "Choose a chapter to revisit."}
            </p>
            <button className="ds-btn" onClick={start}>
              {startLabel}
              <I n="arrow-right" />
            </button>
          </div>
          <Guide mood={first ? "greeting" : "happy"} />
        </section>
        <Goals />
        <section className="ds-subject-section">
          <div className="ds-between ds-section">
            <h2>Your subjects</h2>
            <Link className="ds-link" to={path("subjects")}>
              Subject library <I n="arrow-right" />
            </Link>
          </div>
          <Cards subjects={list} />
        </section>
      </div>
      <div className="ds-split">
        <section className="ds-card ds-stack">
          <div className="ds-between">
            <h2>{subject.name}</h2>
            <button className="ds-link" onClick={() => browse(subject)}>
              All chapters <I n="arrow-right" />
            </button>
          </div>
          {subject.lessons.length > 0 && (
            <details className="ds-outline">
              <summary>
                Subject chapters{" "}
                <small>
                  {subject.lessons.length}{" "}
                  {subject.lessons.length === 1 ? "lesson" : "lessons"}
                </small>
              </summary>
              <LessonRows lessons={subject.lessons} />
            </details>
          )}
          {recommended.length > 0 && (
            <div>
              <h3>Recommended lessons</h3>
              <div className="ds-rows">
                {recommended.map((l) => (
                  <button key={l.id} onClick={() => open(l)}>
                    <span>
                      <I n="journal-text" />
                    </span>
                    <div>
                      {l.title}
                      <small>{owner(l).name}</small>
                    </div>
                    <I n="chevron-right" />
                  </button>
                ))}
              </div>
            </div>
          )}
          <div className="ds-actions">
            <Link className="ds-btn ds-light" to={path("lab")}>
              <I n="flask" /> Visual lab
            </Link>
            <Link className="ds-btn" to={path("practice") + "?quick=1"}>
              <I n="lightning-charge" /> Quick practice
            </Link>
          </div>
        </section>
        <Week />
      </div>
    </>
  );
}
export function Subjects() {
  const { list, book, update, open } = useStudio();
  const query = book.query ?? "",
    filter = list.some((s) => s.id === book.filter) ? book.filter : "";
  const matches = (s: string) =>
    s.toLowerCase().includes(query.trim().toLowerCase());
  const options = list.filter((s) => !filter || filter === s.id);
  const results = options.filter(
    (s) => matches(s.name) || s.lessons.some((l) => matches(l.title)),
  );
  return (
    <>
      <Heading title="Subject library" sub="Choose a subject or chapter" />
      <div className="ds-filters">
        <label>
          Search
          <input
            type="search"
            value={query}
            placeholder="Search subjects and chapters"
            onChange={(e) => update({ query: e.target.value })}
          />
        </label>
        <label>
          Subject
          <select
            value={filter}
            onChange={(e) => update({ filter: e.target.value })}
          >
            <option value="">All subjects</option>
            {list.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </label>
      </div>
      {results.length ? (
        <Cards subjects={results} library />
      ) : (
        <div className="ds-card">
          <p>No matching subjects or chapters.</p>
          <button
            className="ds-link"
            onClick={() => update({ query: "", filter: "" })}
          >
            Clear search
          </button>
        </div>
      )}
      {query.trim() &&
        results.map((s) => {
          const chapters = s.lessons.filter((l) => matches(l.title));
          return chapters.length ? (
            <section className="ds-card ds-rows" key={s.id}>
              <h3>{s.name} chapters</h3>
              {chapters.map((l) => (
                <button key={l.id} onClick={() => open(l)}>
                  {l.title}
                  <I n="arrow-right" />
                </button>
              ))}
            </section>
          ) : null;
        })}
    </>
  );
}
export function Syllabus() {
  const { subject, book, path, open, next: recommended } = useStudio();
  const n = count(subject, book.done),
    total = subject.lessons.length;
  const next =
    recommended && subject.lessons.includes(recommended)
      ? recommended
      : subject.lessons.find((l) => !book.done.includes(l.id));
  return (
    <>
      <Link className="ds-link" to={path("subjects")}>
        <I n="arrow-left" />
        Subject library
      </Link>
      <Heading
        title={subject.name}
        sub={
          n +
          " of " +
          total +
          (total === 1 ? " lesson complete" : " lessons complete")
        }
      >
        {total > 0 && (
          <button
            className="ds-btn"
            onClick={() => open(next ?? subject.lessons[0])}
          >
            {!next
              ? "Review lessons"
              : next.id === book.current
                ? "Continue learning"
                : n
                  ? "Start next lesson"
                  : "Start lesson"}
            <I n="arrow-right" />
          </button>
        )}
      </Heading>
      <Meter value={n} total={total} />
      <Outline subject={subject} />
    </>
  );
}
