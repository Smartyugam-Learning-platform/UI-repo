import { BankQuestion } from "../../shared/Assessment";
import { useState } from "react";
import { Link } from "react-router-dom";
import { DictSelect, Empty, Panel } from "../../../src/components/ui";
import { useMine } from "../../../src/store/local";
import { subjects } from "../data/units";
import type { Course } from "../service";

export function Bank({ course, past }: { course: Course; past: boolean }) {
  const [subject, select] = useState("All");
  const [query, search] = useState("");
  const [year, choose] = useState("All");
  const [saved] = useMine<string[]>("neet.savedQuestions", []);
  const [only, filter] = useState(false);
  const years = [...new Set(course.previous.map((p) => String(p.year)))];
  const results = course.lessons
    .filter((u) => subject === "All" || u.subject === subject)
    .flatMap((u) => {
      const questions = past
        ? course.previous
            .filter((p) => p.unitId === u.id)
            .map((p) => ({
              q: p.question,
              year: String(p.year),
              source: p.source,
            }))
        : u.questions.map((q) => ({ q, year: "", source: "" }));
      return questions.map(({ q, year, source }, i) => ({
        q,
        year,
        source,
        u,
        index: year
          ? questions.slice(0, i).filter((p) => p.year === year).length
          : i,
      }));
    })
    .filter(
      ({ q, u, year: y }) =>
        (!only || saved.includes(q.q)) &&
        (year === "All" || y === year) &&
        [q.q, u.chapter, u.title]
          .join(" ")
          .toLowerCase()
          .includes(query.trim().toLowerCase()),
    );
  return (
    <section className="stack">
      <h1>{past ? "Previous-year questions" : "Question bank"}</h1>
      <div className="tools">
        <DictSelect
          label="Subject"
          items={["All", ...subjects]}
          value={subject}
          change={select}
        />
        {past && (
          <DictSelect
            label="Paper year"
            items={["All", ...years]}
            value={year}
            change={choose}
          />
        )}
        <label>
          Search topic or question
          <input
            type="search"
            value={query}
            onChange={(e) => search(e.target.value)}
          />
        </label>
        <button className="chip" onClick={() => filter(!only)}>
          {only ? "Show all" : "Saved only"}
        </button>
      </div>
      {past && !years.length ? (
        <Panel title="No verified papers available">
          <p>
            Year filters and source links will be available when verified
            questions are supplied.
          </p>
          <Link className="btn" to="?view=bank">
            Practise original demo questions
          </Link>
        </Panel>
      ) : (
        !results.length && <Empty>No matching questions.</Empty>
      )}
      {results.map(({ q, year, source, u, index }) => (
        <BankQuestion
          key={u.id + year + index}
          scope="neet."
          q={q}
          label={u.subject + " · " + u.title + " · " + (year || "Demo MCQ")}
        >
          {source && (
            <a className="text-button" href={source}>
              View source
            </a>
          )}
          <Link
            className="btn"
            to={
              "?view=practice&unit=" +
              u.id +
              "&q=" +
              index +
              (year ? "&year=" + year : "")
            }
          >
            Attempt MCQ
          </Link>
          <Link className="chip" to={"?view=learn&unit=" + u.id}>
            Study topic
          </Link>
        </BankQuestion>
      ))}
    </section>
  );
}
