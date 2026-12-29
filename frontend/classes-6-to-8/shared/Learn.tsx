import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { I } from "../../src/components/ui";
import { useSpeech } from "../../src/hooks/speech";
import {
  ActivityGuide,
  ActivityHeader,
  Guide,
  Heading,
  ReturnLink,
  useStudio,
  include,
  toggle,
} from "./Studio";
import { SeedDiagram } from "./SeedDiagram";
import { SubjectArt } from "./Art";
import { Diagram } from "./Experiments";

function spoken(text: string) {
  return text
    .replaceAll("Ω", " ohms ")
    .replaceAll("m²", " square metres ")
    .replaceAll("V = IR", "Voltage equals current times resistance")
    .replaceAll("P = VI", "Power equals voltage times current")
    .replaceAll(" = ", " equals ");
}
export function Lesson() {
  const { book, lesson, update, subject, open, go, url } = useStudio();
  const { id, title, text, lab, panels } = lesson;
  const index = subject.lessons.indexOf(lesson),
    done = book.done.includes(id),
    star = book.saved.includes(id);
  const speech = useSpeech(true);
  useEffect(() => {
    if (book.current !== id || book.focus !== subject.id)
      update({ current: id, focus: subject.id });
  }, [book.current, book.focus, id, subject.id, update]);
  const [toolsOpen, setToolsOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  useEffect(() => {
    if (!saving) return;
    const timer = setTimeout(() => setSaving(false), 350);
    return () => clearTimeout(timer);
  }, [saving, book.notes]);
  const tools = [
    ["tutor", "chat-dots", "Ask Momo"],
    ...(panels?.length ? [["comic", "book", "Illustrated lesson"]] : []),
    ...(lab ? [["lab", "flask", "Explore visually"]] : []),
    ...(subject.questions?.length
      ? [
          [
            "practice",
            "pencil",
            subject.questions.some((q) => q.unitId === id)
              ? "Practise this topic"
              : "Practise " + subject.name,
          ],
        ]
      : []),
  ];
  function finish() {
    update(
      {
        done: include(book.done, id),
        current: id,
        focus: subject.id,
        visited: include(book.visited, subject.id),
      },
      "lesson",
    );
    go(
      lab
        ? url("lab", lesson)
        : subject.questions?.length
          ? url("practice", lesson)
          : url("syllabus", undefined, subject),
    );
  }
  return (
    <>
      <div className="ds-between ds-lesson-nav">
        <Link className="ds-link" to={url("syllabus", undefined, subject)}>
          <I n="arrow-left" />
          {subject.name} chapters
        </Link>
        <button
          type="button"
          className="ds-btn ds-light ds-show-tools"
          aria-controls="lesson-tools"
          aria-expanded={toolsOpen}
          onClick={() => setToolsOpen(!toolsOpen)}
        >
          <I n={toolsOpen ? "x-lg" : "journal-text"} />
          {toolsOpen ? "Close tools" : "Tools & notes"}
        </button>
        <label className="ds-select">
          <span>Chapter navigation</span>
          <select
            value={id}
            onChange={(e) =>
              open(subject.lessons.find((l) => l.id === e.target.value)!)
            }
          >
            {subject.lessons.map((l, i) => (
              <option key={l.id} value={l.id}>
                {i + 1}. {l.title}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="ds-split ds-lesson" data-open={toolsOpen}>
        <article className="ds-card ds-stack">
          <Heading
            sub={"Lesson " + (index + 1) + " of " + subject.lessons.length}
            title={title}
          />
          <div className="ds-actions">
            <button
              className="ds-btn ds-light"
              onClick={() =>
                speech.speaking ? speech.stop() : speech.say(spoken(text))
              }
            >
              <I n="volume-up" />
              {speech.speaking ? "Stop reading" : "Read aloud"}
            </button>
            <button
              className="ds-btn ds-light"
              aria-pressed={star}
              onClick={() => update({ saved: toggle(book.saved, id) })}
            >
              <I n={star ? "bookmark-fill" : "bookmark"} />
              {star ? "Bookmarked" : "Bookmark"}
            </button>
          </div>
          {speech.status && <small role="status">{speech.status}</small>}
          {lab && (
            <Diagram
              mode={lab}
              value={lab === "plant" ? 4 : lab === "graph" ? 1 : 3}
            />
          )}
          <p className="ds-text">{text}</p>
          <div className="ds-between">
            <small>
              {done
                ? "Lesson completed"
                : lab
                  ? "Up next · Visual lab"
                  : subject.questions?.length
                    ? "Up next · Practice"
                    : "Back to chapters"}
            </small>
            <button className="ds-btn" onClick={finish}>
              {done ? "Continue" : "Mark complete"}
              <I n={done ? "arrow-right" : "check2"} />
            </button>
          </div>
          <div className="ds-between ds-topline">
            <button
              className="ds-link"
              disabled={!index}
              onClick={() => open(subject.lessons[index - 1])}
            >
              <I n="arrow-left" />
              Previous lesson
            </button>
            <button
              className="ds-link"
              disabled={index === subject.lessons.length - 1}
              onClick={() => open(subject.lessons[index + 1])}
            >
              Next lesson <I n="arrow-right" />
            </button>
          </div>
        </article>
        <div id="lesson-tools" className="ds-stack">
          <section className="ds-card">
            <div className="ds-coach">
              <Guide mood={speech.speaking ? "speaking" : "idle"} />
              <h3>Learn with Momo</h3>
            </div>
            <div className="ds-rows">
              {tools.map(([key, icon, label]) => (
                <Link key={key} to={url(key, lesson)}>
                  <span>
                    <I n={icon} />
                  </span>
                  {label}
                  <I n="chevron-right" />
                </Link>
              ))}
            </div>
          </section>
          <label className="ds-card">
            My lesson notes
            <textarea
              rows={4}
              placeholder="What did you learn?"
              value={book.notes[id] ?? ""}
              onChange={(e) => {
                update({ notes: { ...book.notes, [id]: e.target.value } });
                setSaving(true);
              }}
            />
            <small role="status">
              {saving
                ? "Saving…"
                : book.notes[id] !== undefined
                  ? "Saved on this device"
                  : "Private to your profile"}
            </small>
          </label>
        </div>
      </div>
    </>
  );
}

function Tutor({ voice = false }: { voice?: boolean }) {
  const { update, book, lesson, subject } = useStudio();
  const { title, id, text } = lesson,
    speech = useSpeech(true);
  const [draft, setDraft] = useState(""),
    [pending, setPending] = useState("");
  const turns = book.chats[id] ?? [];
  const timer = useRef<number | undefined>(undefined);
  const messages = useRef<HTMLDivElement>(null);
  const auto = book.auto ?? voice;
  const latest = useRef({ book, update });
  useEffect(() => {
    latest.current = { book, update };
  });
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (messages.current)
      messages.current.scrollTop = messages.current.scrollHeight;
  }, [turns.length, pending]);
  const prompts = ["Explain this lesson simply.", "What should I remember?"];
  function ask(input: string) {
    const q = input.trim();
    if (!q || pending || speech.listening) return;
    speech.stop();
    setPending(q);
    setDraft("");
    // Local tutor uses only the current lesson. Never invent an answer for a different topic.
    const keywords = q.toLowerCase().match(/[\p{L}]{4,}/gu) ?? [];
    const sentences = text.split(/(?<=\.)\s+/);
    const match = sentences.findIndex((sentence) =>
      keywords.some((word) => sentence.toLowerCase().includes(word)),
    );
    const relevant =
      match === -1 ? undefined : sentences.slice(match, match + 2).join(" ");
    const a = prompts.includes(q)
      ? q === prompts[1]
        ? text.split(/(?<=\.)\s+/)[0]
        : text
      : (relevant ??
        "I couldn’t find that in this lesson. Try asking about " +
          title +
          " or return to the chapter.");
    timer.current = window.setTimeout(() => {
      const { book, update } = latest.current;
      update({ chats: { ...book.chats, [id]: [...turns, { q, a }] } });
      setPending("");
      if (auto) speech.say(spoken(a));
    }, 400);
  }
  const status = speech.listening
    ? "Listening…"
    : pending
      ? "Preparing a reply…"
      : speech.speaking
        ? "Speaking…"
        : speech.status;
  const started = turns.length > 0 || !!pending;
  return (
    <>
      <ActivityHeader title="Ask Momo" topic={subject.name + " · " + title} />
      <section className="ds-sheet ds-ask">
        <ActivityGuide
          mood={
            speech.listening
              ? "listening"
              : pending
                ? "thinking"
                : speech.speaking
                  ? "speaking"
                  : "happy"
          }
        >
          <strong>What would you like to know?</strong>
          <p role="status" className={!status ? "ds-suggestion" : undefined}>
            {status || "Type a question or tap the microphone to speak."}
          </p>
        </ActivityGuide>
        <div className={"ds-chat" + (started ? " has-turns" : "")}>
          {started && (
            <>
              <div className="ds-between ds-chat-head">
                <h2>Conversation</h2>
                <button
                  className="ds-link"
                  disabled={!!pending}
                  onClick={() => {
                    if (
                      window.confirm(
                        "Clear this conversation for " + title + "?",
                      )
                    ) {
                      speech.stop();
                      update({ chats: { ...book.chats, [id]: [] } });
                    }
                  }}
                >
                  <I n="trash" />
                  <span>
                    Clear<span className="ds-wide"> conversation</span>
                  </span>
                </button>
              </div>
              <div
                className="ds-messages"
                ref={messages}
                role="log"
                aria-label="Conversation with Momo"
                tabIndex={0}
              >
                {turns.map(({ q, a }, i) => (
                  <div key={i}>
                    <p>
                      <span className="sr-only">You </span>
                      {q}
                    </p>
                    <p>
                      <span className="sr-only">Momo </span>
                      {a}
                      <small>Lesson · {title}</small>
                    </p>
                  </div>
                ))}
                {pending && (
                  <div>
                    <p>{pending}</p>
                    <p>Preparing a reply…</p>
                  </div>
                )}
              </div>
            </>
          )}
          <div className="ds-prompts">
            {!started && <h2>Try a question</h2>}
            {prompts.map((q, index) => (
              <button
                key={q}
                disabled={!!pending || speech.listening}
                onClick={() => ask(q)}
              >
                <I n={index ? "lightbulb" : "chat-quote"} />
                <span className="ds-long-question">{q}</span>
                <span className="ds-short-question">
                  {index ? "Key points" : "Explain simply"}
                </span>
                <I n="arrow-up-right" />
              </button>
            ))}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              ask(draft);
            }}
            className="ds-composer"
          >
            <label htmlFor="ds-question" className="sr-only">
              Your question
            </label>
            <input
              id="ds-question"
              autoComplete="off"
              placeholder="Ask a question…"
              value={draft}
              readOnly={!!pending}
              onChange={(e) => setDraft(e.target.value)}
            />
            <button
              type="button"
              className="ds-mic"
              aria-pressed={speech.listening}
              aria-label={
                speech.listening ? "Stop microphone" : "Start microphone"
              }
              title={speech.listening ? "Stop microphone" : "Start microphone"}
              disabled={!!pending}
              onClick={() =>
                speech.listening ? speech.stop() : speech.listen(setDraft)
              }
            >
              <I n={speech.listening ? "stop-fill" : "mic-fill"} />
            </button>
            <button
              type="submit"
              aria-label="Send"
              className="ds-btn"
              disabled={!draft.trim() || !!pending || speech.listening}
            >
              <span className="ds-wide">Send</span>
              <I n="send-fill" />
            </button>
          </form>
          <div className="ds-audio">
            <label className="ds-check">
              <input
                type="checkbox"
                checked={auto}
                onChange={() => {
                  speech.stop();
                  update({ auto: !auto });
                }}
              />
              Read replies aloud
            </label>
            {!!turns.length && (
              <button
                className="ds-link"
                disabled={!!pending || speech.listening}
                onClick={() =>
                  speech.speaking
                    ? speech.stop()
                    : speech.say(spoken(turns.at(-1)!.a))
                }
              >
                <I n={speech.speaking ? "stop-circle" : "volume-up"} />
                <span>
                  {speech.speaking ? "Stop" : "Read"}
                  <span className="ds-wide">
                    {speech.speaking ? " playback" : " response"}
                  </span>
                </span>
              </button>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
export function AITutor() {
  return <Tutor />;
}
export function VoiceLearning() {
  return <Tutor voice />;
}

export function IllustratedLesson() {
  const { lesson, book, subject, update, goals } = useStudio(),
    speech = useSpeech(true);
  const [stack, setStack] = useState(false);
  const { id, panels = [] } = lesson;
  const last = Math.ceil(panels.length / 2) - 1,
    spread = Math.min(last, book.spreads[id] ?? 0),
    done = book.read.includes(id) && goals.includes("comic");
  function move(n: number) {
    speech.stop();
    update({ spreads: { ...book.spreads, [id]: n } });
  }
  if (!panels.length)
    return (
      <>
        <ReturnLink />
        <p>There are no illustrated panels for this lesson.</p>
      </>
    );
  return (
    <>
      <ReturnLink />
      <Heading
        title={lesson.title}
        sub={
          "Illustrated lesson · Spread " + (spread + 1) + " of " + (last + 1)
        }
      >
        <button className="ds-btn ds-light" onClick={() => setStack(!stack)}>
          <I n="layout-split" />
          {stack ? "Side by side" : "Stack panels"}
        </button>
      </Heading>
      <div className={stack ? "ds-stack" : "ds-pair"}>
        {panels.slice(spread * 2, spread * 2 + 2).map((text, i) => {
          const index = spread * 2 + i;
          return (
            <article className="ds-stack ds-card" key={index}>
              {lesson.lab === "plant" && index < 6 ? (
                <SeedDiagram stage={index} />
              ) : (
                <div className="ds-art">
                  <SubjectArt id={subject.id} />
                </div>
              )}
              <small>Panel {index + 1}</small>
              <p className="ds-text">{text}</p>
              <button
                className="ds-link"
                onClick={() =>
                  speech.speaking ? speech.stop() : speech.say(spoken(text))
                }
              >
                <I n="volume-up" />
                {speech.speaking ? "Stop narration" : "Read panel"}
              </button>
            </article>
          );
        })}
      </div>
      {speech.status && <p role="status">{speech.status}</p>}
      <div className="ds-between">
        <button
          className="ds-link"
          disabled={!spread}
          onClick={() => move(spread - 1)}
        >
          <I n="arrow-left" />
          Previous spread
        </button>
        {spread < last ? (
          <button className="ds-btn" onClick={() => move(spread + 1)}>
            Next spread
            <I n="arrow-right" />
          </button>
        ) : (
          <button
            className="ds-btn"
            disabled={done}
            onClick={() => {
              speech.stop();
              update({ read: include(book.read, id) }, "comic");
            }}
          >
            {done ? "Chapter completed" : "Complete chapter"}
            <I n="check2" />
          </button>
        )}
      </div>
    </>
  );
}
