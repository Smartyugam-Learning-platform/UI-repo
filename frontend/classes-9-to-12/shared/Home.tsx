import { Link } from "react-router-dom";
import { I } from "../../src/components/ui";
import { SubjectCards, useDashboard, useTodayTasks } from "./StudySpace";
import { LessonGraphic } from "./Illustrations";

type Course = ReturnType<typeof useDashboard>["course"];

function Subjects({ course }: { course: Course }) {
  return (
    <section className="sch-subjects">
      <header>
        <h2>My subjects</h2>
        <Link to="/scholar/subjects">
          View all <I n="arrow-right" />
        </Link>
      </header>
      <SubjectCards course={course} />
    </section>
  );
}

function ThisWeek({ now }: { now: Date }) {
  // The planner expects a local date, including when the week spans two months.
  const offset = (now.getDay() + 6) % 7;
  return (
    <nav className="sch-week" aria-label="Open a day in the planner">
      {Array.from({ length: 7 }, (_, i) => {
        const day = new Date(now);
        day.setDate(day.getDate() - offset + i);
        const date = [
          day.getFullYear(),
          String(day.getMonth() + 1).padStart(2, "0"),
          String(day.getDate()).padStart(2, "0"),
        ].join("-");
        const full = day.toLocaleDateString("en-GB", { dateStyle: "full" });
        return (
          <Link
            key={date}
            to={"/scholar/planner?date=" + date}
            aria-current={i === offset ? "date" : undefined}
            aria-label={"Open planner for " + full}
            title={full}
          >
            <span>
              {day.toLocaleDateString("en-GB", { weekday: "narrow" })}
            </span>
            <b>{day.getDate()}</b>
          </Link>
        );
      })}
    </nav>
  );
}

function Today({ now }: { now: Date }) {
  const { list, toggle } = useTodayTasks();
  return (
    <section className="sch-plan">
      <header>
        <h2>Today’s plan</h2>
        <Link to="/scholar/planner">
          {list.length > 3 ? "All " + list.length + " tasks" : "Planner"}{" "}
          <I n="arrow-up-right" />
        </Link>
      </header>
      <ThisWeek now={now} />
      {list.length ? (
        <div className="sch-tasks">
          {list.slice(0, 3).map((t) => (
            <label key={t.id}>
              <input
                type="checkbox"
                checked={t.done}
                onChange={() => toggle(t.id)}
              />
              <span>
                {t.title}
                <small>
                  {t.subject}
                  {t.exam && " · Exam"}
                </small>
              </span>
            </label>
          ))}
        </div>
      ) : (
        <p>No tasks planned for today.</p>
      )}
      <Link className="sch-add" to="/scholar/planner?new=task">
        <I n="plus-lg" /> Add task
      </Link>
    </section>
  );
}

export default function Home() {
  const { course, next, action, now, greeting, name } = useDashboard();
  const { topics, open } = course;
  return (
    <div className="sch-home">
      <header className="sch-heading">
        <h1>
          {greeting}
          {name && name !== "Learner" ? ", " + name : ""}
        </h1>
        <span>
          {now.toLocaleDateString("en-GB", {
            weekday: "long",
            day: "numeric",
            month: "long",
          })}
        </span>
      </header>
      <div className="sch-layout">
        <section className="sch-lesson">
          <LessonGraphic />
          <div className="sch-lesson-copy">
            {next ? (
              <>
                <div className="sch-meta">
                  <strong>{topics[next.id].name}</strong>
                  <span>
                    Lesson {next.index + 1} of {topics[next.id].chapters.length}
                  </span>
                </div>
                <h2>{next.title}</h2>
                <button onClick={() => open(next.id, next.index)}>
                  {action} <I n="arrow-right" />
                </button>
              </>
            ) : (
              <>
                <h2>Lessons are on the way</h2>
                <p>Your first lesson will appear here when it’s published.</p>
              </>
            )}
          </div>
        </section>
        <Subjects course={course} />
        <Today now={now} />
      </div>
    </div>
  );
}
