import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { gradeName, pages } from "../data/catalog";
import { useLocal, useStore } from "../store/local";
import { useWorkflow, type Doc } from "../data/workflows";
import { Panel, Btn, I, DictSelect, Modal, Empty } from "../components/ui";
import { MaterialRow, UploadActions } from "./admin/Library";
import { reviewPath, libraryPath } from "./admin/materials";
import { downloadOriginal } from "./admin/files";
export function Documents({ p }: { p: string }) {
  const { docs, versions, commit } = useWorkflow(),
    [params] = useSearchParams(),
    [id] = useLocal("currentDoc", "science-guide"),
    [query, Q] = useState(""),
    [filter, F] = useState(params.get("status") || "All"),
    [sort, Sort] = useState("Newest first"),
    [restore, R] = useState<Doc | null>(null),
    [compare, C] = useState<Doc | null>(null),
    { notice } = useStore(),
    doc = docs.find((d) => d.id === (params.get("doc") || id));
  const shown = docs
    .filter(
      (d) =>
        (p !== "approvals" ||
          [
            "Pending approval",
            "Approved",
            "Rejected",
            "Changes requested",
            "Published",
          ].includes(d.status)) &&
        [
          d.title,
          d.board,
          d.subject,
          d.filename,
          d.kind,
          gradeName(d.grade),
          d.language,
        ]
          .join(" ")
          .toLowerCase()
          .includes(query.toLowerCase()) &&
        (filter === "All" || d.status === filter),
    )
    .sort((a, b) =>
      sort === "Title A–Z"
        ? a.title.localeCompare(b.title)
        : b.date.localeCompare(a.date),
    );
  if (p === "extraction" || p === "verification")
    return !doc ? (
      <Panel title="Choose a file">
        <Btn to="/admin/library">Open library</Btn>
      </Panel>
    ) : (
      <Verify key={doc.id + p} doc={doc} extracted={p === "extraction"} />
    );
  return (
    <div className="stack">
      <div className="row spread">
        <h1>{pages.admin[p]}</h1>
        <UploadActions />
      </div>
      {p === "versions" ? (
        <Panel title="Publication history">
          {versions.length ? (
            versions.map((v) => (
              <div className="record" key={v.id}>
                <div>
                  <strong>
                    {v.doc.title} · v{v.doc.version}
                  </strong>
                  <small>
                    {v.author} · {new Date(v.time).toLocaleDateString()} ·{" "}
                    {v.summary}
                  </small>
                </div>
                <div className="tools">
                  <button className="chip" onClick={() => C(v.doc)}>
                    Compare
                  </button>
                  <button className="chip" onClick={() => R(v.doc)}>
                    Restore
                  </button>
                </div>
              </div>
            ))
          ) : (
            <Empty>
              Publish an approved document to create its first snapshot.
            </Empty>
          )}
        </Panel>
      ) : (
        <Panel
          title={
            p === "approvals" ? "Review decisions" : "Books and syllabuses"
          }
        >
          <div className="tools">
            <label>
              Search documents
              <input
                value={query}
                onChange={(e) => Q(e.target.value)}
                placeholder="Title, class, subject or board"
              />
            </label>
            <DictSelect
              label="Status"
              value={filter}
              items={["All", ...new Set(docs.map((d) => d.status))]}
              change={F}
            />
            <DictSelect
              label="Sort"
              value={sort}
              items={["Newest first", "Title A–Z"]}
              change={Sort}
            />
          </div>
          {shown.map((d) => (
            <MaterialRow key={d.id} doc={d} />
          ))}
          {!shown.length && <Empty>No matching documents.</Empty>}
        </Panel>
      )}
      {compare && (
        <Modal title="Compare with current document" close={() => C(null)}>
          <h3>Version {compare.version}</h3>
          <p className="pre">{compare.body}</p>
          <h3>Current content</h3>
          <p className="pre">{docs.find((d) => d.id === compare.id)?.body}</p>
        </Modal>
      )}
      {restore && (
        <Modal title="Restore this snapshot?" close={() => R(null)}>
          <p>A new version will preserve the publication history.</p>
          <button
            className="btn"
            onClick={() => {
              commit(
                { ...restore, status: "Published" },
                "Restored v" + restore.version,
              );
              R(null);
              notice("Snapshot restored.");
            }}
          >
            Confirm restore
          </button>
        </Modal>
      )}
    </div>
  );
}
function Verify({ doc, extracted }: { doc: Doc; extracted: boolean }) {
  const { commit } = useWorkflow(),
    { notice } = useStore(),
    [body, B] = useState(doc.body),
    [title, T] = useState(doc.title),
    [comment, C] = useState(doc.comment),
    [tab, A] = useState("Draft"),
    go = useNavigate(),
    editable = [
      "Draft",
      "Extracted",
      "Verified",
      "Changes requested",
      "Rejected",
    ].includes(doc.status);
  function update(status: string, action: string) {
    if (
      !editable &&
      (status === "Changes requested" || status === "Rejected") &&
      !comment.trim()
    ) {
      notice("Add a review comment explaining the decision.");
      return;
    }
    commit({ ...doc, body, title: title.trim(), comment, status }, action);
    notice(action + ".");
    if (status === "Pending approval") go("/admin/approvals");
    if (status === "Published") go("/admin/versions");
  }
  return (
    <div className="stack">
      <Link className="ad-back" to={libraryPath(doc)}>
        <I n="arrow-left" /> {gradeName(doc.grade)} library
      </Link>
      <h1>{extracted ? "File preview" : doc.title}</h1>
      <div className="row">
        <span className="status">{doc.status}</span>
        <strong>{doc.filename}</strong>
        <small>
          {doc.kind ?? "Syllabus"} · {doc.subject} · {doc.board} ·{" "}
          {gradeName(doc.grade)} · {doc.language ?? "English"}
        </small>
        {doc.fileKey && (
          <button
            className="btn secondary"
            onClick={async () => {
              try {
                await downloadOriginal(doc.fileKey!, doc.filename);
              } catch {
                notice("Original file unavailable in this browser.");
              }
            }}
          >
            <I n="download" />
            Download original
          </button>
        )}
      </div>
      {extracted ? (
        <Panel title="Source preview">
          <p className="pre">{doc.source}</p>
          <Btn to={reviewPath(doc.id)}>Open verification</Btn>
        </Panel>
      ) : (
        <>
          <div className="tools mobile-only">
            {["Source", "Draft"].map((n) => (
              <button
                className={"chip " + (tab === n ? "selected" : "")}
                key={n}
                onClick={() => A(n)}
              >
                {n}
              </button>
            ))}
          </div>
          <div className={"two-grid compare tab-" + tab}>
            <Panel title="Source preview">
              <small>
                {doc.filename} · {doc.bytes} bytes
              </small>
              <p className="pre">{doc.source}</p>
            </Panel>
            <Panel title="Curriculum outline">
              <label>
                Document title
                <input
                  readOnly={!editable}
                  value={title}
                  onChange={(e) => T(e.target.value)}
                />
              </label>
              <label>
                Chapters and objectives
                <textarea
                  rows={8}
                  maxLength={12000}
                  placeholder={
                    "Chapter 1 · Chapter title" +
                    String.fromCharCode(10) +
                    "Describe the learning objective."
                  }
                  readOnly={!editable}
                  value={body}
                  onChange={(e) => B(e.target.value)}
                />
              </label>
            </Panel>
          </div>
          <Panel title="Workflow actions">
            <label>
              Review comments
              <textarea
                readOnly={doc.status === "Published"}
                maxLength={2000}
                value={comment}
                onChange={(e) => C(e.target.value)}
              />
            </label>
            <div className="tools">
              {editable ? (
                <>
                  <button
                    className="btn secondary"
                    disabled={!title.trim() || !body.trim()}
                    onClick={() => update("Verified", "Saved verification")}
                  >
                    Save verification
                  </button>
                  <button
                    className="btn"
                    disabled={!title.trim() || !body.trim()}
                    onClick={() =>
                      update("Pending approval", "Submitted for approval")
                    }
                  >
                    Submit for approval
                  </button>
                </>
              ) : doc.status === "Pending approval" ? (
                ["Approve", "Request changes", "Reject"].map((s, i) => (
                  <button
                    key={s}
                    className={"btn " + (i ? "secondary" : "")}
                    onClick={() =>
                      update(
                        ["Approved", "Changes requested", "Rejected"][i],
                        s,
                      )
                    }
                  >
                    {s}
                  </button>
                ))
              ) : doc.status === "Approved" ? (
                <button
                  className="btn"
                  onClick={() =>
                    update(
                      "Published",
                      doc.kind === "Book"
                        ? "Published book"
                        : "Published syllabus",
                    )
                  }
                >
                  Publish document
                </button>
              ) : (
                <Btn to="/admin/versions">View publication history</Btn>
              )}
            </div>
          </Panel>
        </>
      )}
    </div>
  );
}
