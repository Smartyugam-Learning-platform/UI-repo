import { useRef, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { I, Panel, DictSelect } from "../../components/ui";
import { classes } from "../../curriculum/classes";
import { boardNames, gradeName } from "../../data/catalog";
import { useWorkflow } from "../../data/workflows";
import { useStore } from "../../store/local";
import { saveOriginal } from "./files";
import {
  selection,
  libraryPath,
  useSyllabus,
  reviewPath,
  matchName,
} from "./materials";

export function Upload() {
  const [params] = useSearchParams();
  return <UploadForm key={params.toString()} params={params} />;
}

function UploadForm({ params }: { params: URLSearchParams }) {
  const { docs, commit } = useWorkflow();
  const { notice, set } = useStore();
  const go = useNavigate();
  const [scope, change] = useState(() => selection(params));
  const subjects = useSyllabus(scope, docs);
  const [kind, choose] = useState<"Book" | "Syllabus">(
    params.get("kind") === "Book" ? "Book" : "Syllabus",
  );
  const [chosenSubject, select] = useState<string | undefined>(
    params.get("subject") || undefined,
  );
  const subject =
    chosenSubject === ""
      ? ""
      : (subjects.find((s) => s.name === chosenSubject)?.name ??
        subjects[0]?.name ??
        "");
  const [custom, nameSubject] = useState("");
  const [language, lang] = useState("English");
  const [file, pick] = useState<File | null>(null);
  const [title, rename] = useState("");
  const [error, warn] = useState("");
  const [busy, saving] = useState(false);
  const working = useRef(false);
  const input = useRef<HTMLInputElement>(null);
  const actual = subject || custom.trim();
  const valid = !!(title.trim() && actual && file && !busy);
  function attach(f?: File) {
    if (working.current || !f) return;
    warn("");
    if (!/\.(txt|pdf)$/i.test(f.name) || !f.size || f.size > 5 * 1024 * 1024) {
      pick(null);
      warn("Choose a non-empty PDF or TXT file up to 5 MB.");
      return;
    }
    if (!title.trim() || title === file?.name.replace(/\.[^.]+$/, ""))
      rename(f.name.replace(/\.[^.]+$/, ""));
    pick(f);
  }
  async function submit() {
    if (!file || !valid || working.current) return;
    working.current = true;
    saving(true);
    warn("");
    try {
      const text = /\.txt$/i.test(file.name);
      const header = await file.slice(0, 1024).text();
      if (
        text
          ? header.includes("\0") || header.includes("%PDF-")
          : !header.includes("%PDF-")
      ) {
        warn(
          "The contents do not match the file type. Choose a readable PDF or plain text file.",
        );
        return;
      }
      const source = text
        ? (await file.slice(0, 48000).text()).trim().slice(0, 12000)
        : "Download the original PDF to review it. Add the chapter outline below before submitting for approval.";
      if (!source) {
        warn("This text file has no readable content.");
        return;
      }
      const id = crypto.randomUUID();
      await saveOriginal(id, file);
      const canonical =
        subjects.find((s) => matchName(s.name) === matchName(actual))?.name ??
        actual;
      commit(
        {
          id,
          kind,
          language,
          fileKey: id,
          title: title.trim(),
          filename: file.name,
          bytes: file.size,
          ...scope,
          subject: canonical,
          source,
          body: text ? source : "",
          status: "Draft",
          version: 0,
          date: "",
          comment: "",
        },
        "Uploaded " + kind.toLowerCase(),
      );
      set("currentDoc", id);
      notice(kind + " saved. Review the outline before publishing.");
      go(reviewPath(id));
    } catch {
      warn("The file could not be saved. Check browser storage and try again.");
    } finally {
      working.current = false;
      saving(false);
    }
  }
  function update(board: string, grade: string) {
    change({
      board,
      grade: classes.find((c) => c.grade === grade)?.grade ?? scope.grade,
    });
    select(undefined);
    nameSubject("");
  }
  return (
    <div className="ad-stack">
      <header className="ad-heading">
        <div>
          <Link className="ad-back" to={libraryPath(scope)}>
            <I n="arrow-left" /> Library
          </Link>
          <h1>Upload {kind.toLowerCase()}</h1>
        </div>
      </header>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void submit();
        }}
      >
        <fieldset disabled={busy} className="ad-upload">
          <Panel title="Material details">
            <div className="ad-types" role="group" aria-label="Material type">
              {(["Book", "Syllabus"] as const).map((t) => (
                <button
                  type="button"
                  key={t}
                  aria-pressed={kind === t}
                  onClick={() => choose(t)}
                >
                  <I n={t === "Book" ? "book" : "file-earmark-text"} />
                  {t}
                </button>
              ))}
            </div>
            <div className="ad-pair">
              <DictSelect
                label="Board"
                value={scope.board}
                items={boardNames}
                change={(v) => update(v, scope.grade)}
              />
              <DictSelect
                label="Class"
                value={gradeName(scope.grade)}
                items={classes.map((c) => c.displayName)}
                change={(v) => update(scope.board, v.replace("Class ", ""))}
              />
              <label>
                Subject
                <select
                  value={subject}
                  onChange={(e) => select(e.target.value)}
                >
                  {subjects.map((s) => (
                    <option key={s.name}>{s.name}</option>
                  ))}
                  <option value="">Other subject</option>
                </select>
              </label>
              <DictSelect
                label="Language"
                items={["English", "Tamil", "Hindi"]}
                value={language}
                change={lang}
              />
            </div>
            {!subject && (
              <label>
                Subject name
                <input
                  required
                  value={custom}
                  maxLength={80}
                  onChange={(e) => nameSubject(e.target.value)}
                  placeholder="Enter a subject"
                />
              </label>
            )}
            <label>
              {kind} title
              <input
                required
                value={title}
                maxLength={160}
                placeholder="Filled from the file name"
                onChange={(e) => rename(e.target.value)}
              />
            </label>
          </Panel>
          <Panel title="Choose a file">
            <input
              ref={input}
              type="file"
              accept=".txt,.pdf"
              aria-label="Choose PDF or text file"
              hidden
              style={{ display: "none" }}
              onChange={(e) => {
                attach(e.target.files?.[0]);
                e.target.value = "";
              }}
            />
            <button
              type="button"
              className="ad-drop"
              onClick={() => input.current?.click()}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                if (e.dataTransfer.files.length !== 1) {
                  warn("Choose one file at a time.");
                  return;
                }
                attach(e.dataTransfer.files[0]);
              }}
            >
              <I n={file ? "file-earmark-check" : "cloud-upload"} />
              <strong>{file?.name ?? "Choose a file or drop it here"}</strong>
              <small>
                {file
                  ? Math.max(1, Math.round(file.size / 1024)) +
                    " KB · Replace file"
                  : "PDF or TXT · Up to 5 MB"}
              </small>
            </button>
            {file && (
              <button
                type="button"
                className="text-button"
                onClick={() => {
                  pick(null);
                  warn("");
                }}
              >
                Remove file
              </button>
            )}
            <p className="ad-muted">
              Files stay in this browser. Add an outline for PDFs during review.
              Text drafts use the first 12,000 characters.
            </p>
            {error && <p role="alert">{error}</p>}
            <div className="ad-actions">
              <Link to={libraryPath(scope)} className="btn secondary">
                Cancel
              </Link>
              <button className="btn" type="submit" disabled={!valid}>
                <I n="upload" />
                {busy ? "Saving…" : "Upload " + kind.toLowerCase()}
              </button>
            </div>
          </Panel>
        </fieldset>
      </form>
    </div>
  );
}
