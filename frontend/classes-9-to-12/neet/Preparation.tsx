import { Link, useSearchParams } from "react-router-dom";
import { useEffect } from "react";
import type { SeniorGrade } from "../../src/curriculum/config";
import { useMine } from "../../src/store/local";
import { Empty, Panel } from "../../src/components/ui";
import { Assessment } from "../shared/Assessment";
import { Planner } from "../shared/Study";
import { subjects } from "./data/units";
import { getPreparation, paper } from "./service";
import { Learn } from "./pages/Learn";
import { Dashboard } from "./pages/Dashboard";
import { Bank } from "./pages/Bank";
import { Review } from "./pages/Review";

const navigation = [
  ["overview", "Overview"],
  ["learn", "Chapters"],
  ["bank", "Question bank"],
  ["previous", "Previous years"],
  ["mock", "Mock exams"],
  ["results", "Results"],
  ["analytics", "Analytics"],
  ["revision", "Revision"],
  ["mistakes", "Mistakes"],
  ["planner", "Planner"],
  ["doubt", "AI doubts"],
];
export function Preparation({ grade }: { grade: SeniorGrade }) {
  const [params, change] = useSearchParams();
  const view = params.get("view") ?? "overview";
  const course = getPreparation(grade);
  const { lessons, track } = course;
  const unit = lessons.find((u) => u.id === params.get("unit")) ?? lessons[0];
  const section =
    view === "exam" ? "mock" : view === "practice" ? "bank" : view;
  const destination = (id: string) =>
    "?view=" +
    id +
    (unit && ["learn", "revision", "doubt"].includes(id)
      ? "&unit=" + unit.id
      : "");
  const [active] = useMine("neet.activeExam", null);
  const { marks, seconds } = track.exam;
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [params]);
  function screen() {
    if (!unit)
      return <Empty>No preparation topics are available for this class.</Empty>;
    switch (view) {
      case "learn":
      case "revision":
      case "doubt":
        return <Learn lessons={lessons} unit={unit} view={view} />;
      case "bank":
      case "previous":
        return <Bank course={course} past={view === "previous"} />;
      case "mock":
        return (
          <Panel title={track.name + " · Timed mock"}>
            <p>
              {paper(course).items.length} demonstration questions ·{" "}
              {seconds / 60} minutes
            </p>
            <p>
              Correct {marks.correct} · Incorrect {marks.wrong} · Unanswered{" "}
              {marks.skipped}
            </p>
            <p>
              Answers are saved as you go. The timer continues if you leave. An
              expired attempt is submitted when you return.
            </p>
            <Link to="?view=exam" className="btn">
              {active ? "Resume examination" : "Start examination"}
            </Link>
          </Panel>
        );
      case "exam":
      case "practice": {
        const exam = view === "exam";
        const set = exam
          ? paper(course)
          : paper(
              course,
              unit,
              params.has("q") ? Number(params.get("q")) : undefined,
              Number(params.get("year")),
            );
        return set.items.length ? (
          <Assessment w="scholar" session={set} exam={exam} />
        ) : (
          <Empty>
            This question set is unavailable. Choose another topic in the
            question bank.
          </Empty>
        );
      }
      case "results":
      case "analytics":
      case "mistakes":
        return (
          <Review
            view={view}
            course={course}
            date={Number(params.get("date"))}
          />
        );
      case "planner":
        return <Planner areas={[...subjects]} />;
      default:
        return <Dashboard course={course} />;
    }
  }
  return (
    <div className="stack">
      <div className="demo-disclosure">
        Class {grade} · Demo lessons, MCQs and marking rules. No official NEET
        syllabus or past papers supplied.
      </div>
      <label className="sc-neet-select">
        NEET section
        <select
          value={section}
          onChange={(e) => change(destination(e.target.value))}
        >
          {navigation.map(([id, title]) => (
            <option key={id} value={id}>
              {title}
            </option>
          ))}
        </select>
      </label>
      <nav className="neet-navigation" aria-label="NEET Preparation">
        {navigation.map(([id, title]) => (
          <Link
            key={id}
            aria-current={section === id ? "page" : undefined}
            to={destination(id)}
          >
            {title}
          </Link>
        ))}
      </nav>
      <div className="neet-view" key={params.toString()}>
        {screen()}
      </div>
    </div>
  );
}
