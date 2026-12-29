import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Btn, I, Panel } from "../../components/ui";
import { boardNames, gradeName } from "../../data/catalog";
import { useWorkflow, type Doc } from "../../data/workflows";
import {
  groups,
  inClass,
  libraryPath,
  reviewPath,
  selection,
  uploadPath,
  useSyllabus,
  type Scope,
} from "./materials";

export function UploadActions({ scope }: { scope?: Scope }) {
  return (
    <div className="ad-actions">
      <Btn
        secondary
        to={
          scope ? uploadPath(scope, "Syllabus") : "/admin/upload?kind=Syllabus"
        }
      >
        <I n="file-earmark-plus" />
        Upload syllabus
      </Btn>
      <Btn to={scope ? uploadPath(scope, "Book") : "/admin/upload?kind=Book"}>
        <I n="cloud-upload" />
        Upload book
      </Btn>
    </div>
  );
}

export function MaterialRow({ doc }: { doc: Doc }) {
  const kind = doc.kind ?? "Syllabus";
  return (
    <Link className="ad-material" to={reviewPath(doc.id)}>
      <span className="ad-glyph" data-kind={kind}>
        <I n={kind === "Book" ? "book" : "file-earmark-text"} />
      </span>
      <div>
        <strong>{doc.title}</strong>
        <small>
          {kind} · {doc.subject} · {gradeName(doc.grade)} · {doc.board}
        </small>
      </div>
      <span className="ad-status" data-status={doc.status}>
        {doc.status}
      </span>
      <I n="chevron-right" />
    </Link>
  );
}

export function Dashboard() {
  const { docs, audit } = useWorkflow();
  const pending = docs.filter((d) => d.status === "Pending approval");
  const published = docs.filter((d) => d.status === "Published");
  const recent = [...docs]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 4);
  return (
    <div className="ad-stack">
      <header className="ad-heading">
        <div>
          <h1>Dashboard</h1>
          <p>Manage your school’s learning materials.</p>
        </div>
        <UploadActions />
      </header>
      <div className="ad-metrics">
        {[
          {
            title: "Library files",
            value: docs.length,
            icon: "collection",
            path: "repository",
          },
          {
            title: "Awaiting approval",
            value: pending.length,
            icon: "clock-history",
            path: "approvals?status=Pending+approval",
          },
          {
            title: "Published",
            value: published.length,
            icon: "check-circle",
            path: "repository?status=Published",
          },
        ].map((m) => (
          <Link key={m.title} to={"/admin/" + m.path}>
            <span className="ad-glyph">
              <I n={m.icon} />
            </span>
            <div>
              <small>{m.title}</small>
              <strong>{m.value}</strong>
            </div>
            <I n="arrow-up-right" />
          </Link>
        ))}
      </div>
      <section>
        <div className="ad-subhead">
          <h2>Class library</h2>
          <Link to="/admin/library">
            Open library <I n="arrow-right" />
          </Link>
        </div>
        <div className="ad-sections">
          {groups.map((group) => {
            const files = docs.filter((d) =>
              group.classes.some((c) => c.grade === d.grade),
            );
            return (
              <Link
                key={group.world}
                to={libraryPath({
                  grade: group.classes[0].grade,
                  board: boardNames[0],
                })}
              >
                <div className="ad-section-top">
                  <I n={group.icon} />
                  <I n="arrow-up-right" />
                </div>
                <h3>{group.label}</h3>
                <span>{group.name}</span>
                <small>
                  {group.classes.length} classes · {files.length}{" "}
                  {files.length === 1 ? "file" : "files"}
                </small>
              </Link>
            );
          })}
        </div>
      </section>
      <div className="ad-columns">
        <Panel>
          <div className="ad-subhead">
            <h2>Recent files</h2>
            <Link to="/admin/repository">
              All uploads <I n="arrow-right" />
            </Link>
          </div>
          {recent.map((doc) => (
            <MaterialRow key={doc.id} doc={doc} />
          ))}
          {!recent.length && (
            <p>Upload your first book or syllabus to get started.</p>
          )}
        </Panel>
        <Panel>
          <div className="ad-subhead">
            <h2>Activity</h2>
            <Link to="/admin/audit">
              Audit log <I n="arrow-right" />
            </Link>
          </div>
          {audit.slice(0, 3).map((a, i) => (
            <div className="ad-log" key={i}>
              <strong>{a.action}</strong>
              <small>
                {a.item} · {a.actor}
              </small>
            </div>
          ))}
          {!audit.length && (
            <p>Uploads, reviews and publication decisions will appear here.</p>
          )}
        </Panel>
      </div>
    </div>
  );
}

export function Library() {
  const [params] = useSearchParams();
  const scope = selection(params);
  const group = groups.find((g) =>
    g.classes.some((c) => c.grade === scope.grade),
  )!;
  return (
    <div className="ad-stack">
      <header className="ad-heading">
        <div>
          <h1>Library</h1>
          <p>Browse each class syllabus and manage uploaded books.</p>
        </div>
        <UploadActions scope={scope} />
      </header>
      <div className="ad-scope">
        <div className="ad-group-line">
          <nav aria-label="Class group" className="ad-groups">
            {groups.map((g) => (
              <Link
                key={g.world}
                aria-current={g === group ? "true" : undefined}
                to={libraryPath({ ...scope, grade: g.classes[0].grade })}
              >
                <I n={g.icon} />
                {g.label}
              </Link>
            ))}
          </nav>
          <BoardPicker scope={scope} />
        </div>
        <nav className="ad-grades" aria-label="Class">
          {group.classes.map((c) => (
            <Link
              key={c.grade}
              aria-current={scope.grade === c.grade ? "page" : undefined}
              to={libraryPath({ ...scope, grade: c.grade })}
            >
              {c.displayName}
            </Link>
          ))}
        </nav>
      </div>
      <ClassLibrary key={scope.board + scope.grade} scope={scope} />
    </div>
  );
}
function BoardPicker({ scope }: { scope: Scope }) {
  const [, change] = useSearchParams();
  return (
    <label className="ad-board">
      Board
      <select
        value={scope.board}
        onChange={(e) => change({ grade: scope.grade, board: e.target.value })}
      >
        {boardNames.map((b) => (
          <option key={b}>{b}</option>
        ))}
      </select>
    </label>
  );
}
function ClassLibrary({ scope }: { scope: Scope }) {
  const { docs } = useWorkflow();
  const [query, search] = useState("");
  const subjects = useSyllabus(scope, docs);
  const files = docs.filter((d) => inClass(scope, d));
  const filtered = files.filter((d) =>
    [d.subject, d.title, d.filename, d.kind ?? "Syllabus", d.status]
      .join(" ")
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
  const name = gradeName(scope.grade);
  return (
    <div className="ad-library">
      <Panel>
        <div className="ad-subhead">
          <h2>{name} syllabus</h2>
          <span className="ad-count">{subjects.length} subjects</span>
        </div>
        <p className="ad-muted">
          Open a subject to see chapters. Sample chapters are labelled.
        </p>
        <div className="ad-subjects">
          {subjects.map((s) => (
            <details key={s.name}>
              <summary>
                <span className="ad-glyph">
                  <I n="journal-bookmark" />
                </span>
                <strong>{s.name}</strong>
                <small>
                  {s.chapters.length}{" "}
                  {s.chapters.length === 1 ? "chapter" : "chapters"}
                </small>
                <I n="chevron-down" />
              </summary>
              <ol>
                {s.chapters.map((c, i) => (
                  <li key={i}>
                    <strong>{c.title}</strong>
                    <small>{c.source}</small>
                    {c.description && <p>{c.description}</p>}
                  </li>
                ))}
              </ol>
              <div className="ad-sub-links">
                <Link to={uploadPath(scope, "Syllabus", s.name)}>
                  <I n="file-earmark-plus" />
                  Upload syllabus
                </Link>
                <Link to={uploadPath(scope, "Book", s.name)}>
                  <I n="plus-lg" />
                  Add book
                </Link>
              </div>
            </details>
          ))}
        </div>
        {!subjects.length && <p>No subjects in this class yet.</p>}
        <Link
          className="ad-link"
          to={"/admin/curriculum?" + new URLSearchParams({ ...scope })}
        >
          Manage curriculum <I n="arrow-right" />
        </Link>
      </Panel>
      <Panel>
        <div className="ad-subhead">
          <h2>Books &amp; files</h2>
          <span className="ad-count">
            {files.length} {files.length === 1 ? "file" : "files"}
          </span>
        </div>
        {files.length > 0 && (
          <input
            type="search"
            aria-label="Search class files"
            placeholder="Search title, subject or status"
            value={query}
            onChange={(e) => search(e.target.value)}
          />
        )}
        {filtered.map((d) => (
          <MaterialRow key={d.id} doc={d} />
        ))}
        {!filtered.length &&
          (files.length > 0 ? (
            <p>
              No matching files.{" "}
              <button className="text-button" onClick={() => search("")}>
                Clear search
              </button>
            </p>
          ) : (
            <div className="ad-empty">
              <I n="bookshelf" />
              <h3>No uploads for {name} yet</h3>
              <p>
                Books and syllabus files for {scope.board} will appear here.
              </p>
              <Btn secondary to={uploadPath(scope, "Book")}>
                <I n="plus-lg" />
                Upload book
              </Btn>
            </div>
          ))}
        <Link className="ad-link" to="/admin/repository">
          All uploads <I n="arrow-right" />
        </Link>
      </Panel>
    </div>
  );
}
