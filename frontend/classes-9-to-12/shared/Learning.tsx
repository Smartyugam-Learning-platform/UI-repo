import { CellLab, Geometry } from "./Experiments";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { scholarLabs, labSummary } from "../../src/curriculum/visuals";
import { SeedDiagram } from "../../src/art/SeedDiagram";
import type { Topic } from "../../src/data/catalog";
import { useLesson, useMine } from "../../src/store/local";
import { Btn, I, Panel, DictSelect } from "../../src/components/ui";
import { useSpeech } from "../../src/hooks/speech";
type World = "scholar";
type StudentWorld = World;
export const practicePath = (w: World) => "/" + w + "/practice";
export function Tutor({
  w,
  voiceMode = false,
  material,
}: {
  w: StudentWorld;
  voiceMode?: boolean;
  material?: Topic;
}) {
  const lesson = useLesson(w),
    topics = material ? [material] : lesson.ids.map((i) => lesson.topics[i]),
    topic = material ?? lesson.topics[lesson.id],
    chapter = material ? 0 : lesson.chapter,
    [history, H] = useMine<{ q: string; a: string }[]>(
      material
        ? "neet.chat." + material.place
        : "chat." +
            lesson.id +
            (w === "scholar"
              ? "." + (topic.lessonKeys?.[chapter] ?? chapter)
              : ""),
      [],
    ),
    [input, Q] = useState(""),
    [thinking, T] = useState(false),
    [readReplies, readAloud] = useMine("speakTutorReplies", false),
    speech = useSpeech(true, w === "scholar"),
    timer = useRef<ReturnType<typeof setTimeout> | null>(null),
    chatLog = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = chatLog.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [history.length, thinking]);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  const prompts = [
    "Explain this lesson",
    ...(topic.questions.length ? ["Give me a practice question"] : []),
    "Review " + topic.chapters[chapter],
  ];
  function ask(q: string) {
    if (!q.trim() || thinking) return;
    speech.stop();
    Q("");
    T(true);
    timer.current = setTimeout(() => {
      const query = q.toLowerCase();
      let a = topic.text[chapter];
      if (query.includes("practice") && topic.questions.length)
        a = topic.questions[0].q + " Hint: " + topic.questions[0].why;
      else if (!query.includes("lesson") && !query.startsWith("review ")) {
        const match = topics
          .flatMap((z) => z.text)
          .map((t) => ({
            t,
            score: query
              .split(/\W+/)
              .filter((k) => k.length > 3 && t.toLowerCase().includes(k))
              .length,
          }))
          .sort((a, b) => b.score - a.score)[0];
        a = match.score
          ? match.t
          : "Try asking about " +
            topic.chapters[chapter] +
            " or choose a prompt below.";
      }
      H([...history, { q: q.trim(), a }]);
      if (readReplies) speech.say(a);
      else speech.present(a);
      T(false);
    }, 300);
  }
  const suggestions = (
    <div className="tools">
      {prompts.map((q) => (
        <button
          key={q}
          disabled={thinking}
          className="chip"
          onClick={() => ask(q)}
        >
          {q}
        </button>
      ))}
    </div>
  );
  const reply = history.at(-1)?.a;
  return (
    <section className="stack">
      <h1>
        {material
          ? "AI doubt solver"
          : voiceMode
            ? "Voice learning"
            : "Your study tutor"}
      </h1>
      <div className="tutor-grid">
        <aside className="panel stack tutor-context">
          {w === "scholar" && !material ? (
            <label className="sc-select">
              Subject
              <select
                disabled={thinking}
                value={lesson.id}
                onChange={(e) => lesson.select(Number(e.target.value))}
              >
                {lesson.ids.map((i) => (
                  <option key={i} value={i}>
                    {lesson.topics[i].name}
                  </option>
                ))}
              </select>
            </label>
          ) : (
            <div className="kicker">{topic.name}</div>
          )}
          <h2>{topic.chapters[chapter]}</h2>
          <p>{topic.text[chapter]}</p>
          <button
            className="chip"
            onClick={() =>
              speech.speaking ? speech.stop() : speech.say(topic.text[chapter])
            }
          >
            <I n="volume-up" />{" "}
            {speech.speaking ? "Stop reading" : "Read aloud"}
          </button>
          <small aria-live="polite">{speech.caption}</small>
        </aside>
        <Panel
          title={voiceMode ? "Speak or type a question" : "Lesson conversation"}
        >
          <label className="switchrow">
            Read replies aloud
            <input
              type="checkbox"
              checked={readReplies}
              onChange={(e) => {
                readAloud(e.target.checked);
                speech.stop();
              }}
            />
          </label>
          <div className="chat-log" ref={chatLog} aria-live="polite">
            {!history.length && (
              <p>Choose a question below or ask about your lesson.</p>
            )}
            {history.map((v, i) => (
              <div key={i}>
                <p className="user-msg">{v.q}</p>
                <p className="answer-msg">{v.a}</p>
              </div>
            ))}
            {thinking && <p>Thinking…</p>}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              ask(input);
            }}
            className="chat-form"
          >
            <label>
              Your question
              <input
                value={input}
                maxLength={400}
                onChange={(e) => Q(e.target.value)}
                placeholder="Ask a question…"
              />
            </label>
            <button
              type="button"
              className="icon"
              aria-pressed={speech.listening}
              aria-label={
                speech.listening ? "Stop microphone" : "Use microphone"
              }
              onClick={() =>
                speech.listening ? speech.stop() : speech.listen(Q)
              }
            >
              <I n={speech.listening ? "stop-circle" : "mic"} />
            </button>
            <button className="btn" disabled={!input.trim() || thinking}>
              Send
            </button>
          </form>
          <small role="status">{speech.status}</small>
          {w === "scholar" && suggestions}
          <div className="tools">
            {reply && (
              <button
                className="chip"
                onClick={() =>
                  speech.speaking ? speech.stop() : speech.say(reply)
                }
              >
                {speech.speaking ? "Stop playback" : "Read response"}
              </button>
            )}
            <button
              disabled={!history.length || thinking}
              className="text-button"
              onClick={() => {
                speech.stop();
                H([]);
              }}
            >
              Clear conversation
            </button>
            {!material && (
              <Link className="text-button" to={"/" + w + "/lesson"}>
                Return to lesson
              </Link>
            )}
          </div>
        </Panel>
      </div>
    </section>
  );
}
export function LabDiagram({ mode, v }: { mode: string; v: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const g = ref.current?.getContext("2d");
    if (!g) return;
    g.clearRect(0, 0, 600, 245);
    g.fillStyle = "#e5edde";
    g.fillRect(0, 0, 600, 245);
    g.strokeStyle = "#46725a";
    g.lineWidth = 4;
    g.font = "18px system-ui";
    g.fillStyle = "#355a47";
    if (mode === "Electric circuit") {
      g.strokeRect(142, 57, 310, 129);
      g.fillStyle = "#cc9b54";
      g.fillRect(200, 170, 65, 33);
      g.fillStyle = "#355a47";
      g.fillText("6 V", 211, 194);
      g.fillStyle = "rgba(239,183,49," + (1 - v / 15) + ")";
      g.beginPath();
      g.arc(384, 57, 28, 0, 7);
      g.fill();
      g.stroke();
      g.fillStyle = "#355a47";
      g.fillText(v + " Ω", 350, 220);
    } else if (mode === "Linear graph") {
      g.lineWidth = 2;
      for (let i = 0; i <= 10; i++) {
        g.strokeStyle = "#c6d6c6";
        g.beginPath();
        g.moveTo(100 + i * 40, 15);
        g.lineTo(100 + i * 40, 220);
        g.stroke();
      }
      g.strokeStyle = "#687c6c";
      g.beginPath();
      g.moveTo(110, 125);
      g.lineTo(490, 125);
      g.moveTo(300, 15);
      g.lineTo(300, 230);
      g.stroke();
      g.strokeStyle = "#b27742";
      g.lineWidth = 4;
      const m = v - 5;
      g.beginPath();
      g.moveTo(160, 125 + m * 24);
      g.lineTo(440, 125 - m * 24);
      g.stroke();
      g.fillText("y = " + m + "x", 75, 36);
    } else if (mode === "Planet orbit") {
      g.strokeStyle = "#adbfa0";
      g.beginPath();
      g.ellipse(300, 122, 168, 77, 0, 0, 7);
      g.stroke();
      g.fillStyle = "#e9b44d";
      g.beginPath();
      g.arc(300, 122, 31, 0, 7);
      g.fill();
      g.fillStyle = "#468694";
      g.beginPath();
      g.arc(
        300 + 168 * Math.cos((v / 10) * Math.PI * 2),
        122 + 77 * Math.sin((v / 10) * Math.PI * 2),
        15,
        0,
        7,
      );
      g.fill();
    } else if (mode === "Water cycle") {
      const phases = [
        "Evaporation",
        "Condensation",
        "Precipitation",
        "Collection",
      ];
      g.fillStyle = "#78a9ae";
      g.fillRect(70, 184, 460, 28);
      g.fillStyle = "#f0c063";
      g.beginPath();
      g.arc(465, 54, 30, 0, 7);
      g.fill();
      g.fillStyle = "#f8fcf5";
      for (let j = 0; j < 4; j++) {
        g.beginPath();
        g.arc(230 + j * 25, 56, 24, 0, 7);
        g.fill();
      }
      g.fillStyle = "#477b8d";
      g.font = "32px system-ui";
      g.fillText(["↑  ↑  ↑", "☁", "↓  ↓  ↓", "≈  ≈  ≈"][v % 4], 245, 131);
      g.font = "17px system-ui";
      g.fillText(phases[v % 4], 240, 235);
    } else {
      for (let j = 0; j < v; j++) {
        g.fillStyle = j % 2 ? "#b98749" : "#d0a660";
        g.beginPath();
        g.ellipse(
          130 + (j % 5) * 78,
          85 + Math.floor(j / 5) * 70,
          17,
          25,
          0.6,
          0,
          7,
        );
        g.fill();
      }
    }
  }, [mode, v]);
  return (
    <canvas
      className="art"
      width="600"
      height="245"
      role="img"
      aria-label={mode + " simulation at setting " + v}
      ref={ref}
    />
  );
}
export function Visual({ w, video = false }: { w: World; video?: boolean }) {
  const [mode, M] = useState(video ? "Plant growth" : "Electric circuit"),
    [v, V] = useState(1),
    [playing, P] = useState(false),
    [speed, S] = useState("Normal"),
    [seen, Save] = useMine<string[]>("experiments", []),
    [watch, W] = useMine<Record<string, number>>("watch", {});
  const max = mode === "Plant growth" ? 5 : mode === "Water cycle" ? 3 : 10,
    min = ["Counting seeds", "Electric circuit"].includes(mode) ? 1 : 0;
  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(
      () => {
        if (v < max) {
          V(v + 1);
          if (video)
            W({
              ...watch,
              [mode]: Math.max(watch[mode] || 0, ((v + 1) / max) * 100),
            });
        } else {
          P(false);
          Save(seen.includes(mode) ? seen : [...seen, mode]);
        }
      },
      speed === "Normal" ? 1500 : 800,
    );
    return () => clearTimeout(t);
  }, [playing, v, max, speed, video, mode, seen, Save, watch, W]);
  const complete = () => {
    Save(seen.includes(mode) ? seen : [...seen, mode]);
  };
  const special =
    mode === "Plant cell" ? (
      <CellLab onComplete={complete} />
    ) : mode === "Geometry" ? (
      <Geometry onComplete={complete} />
    ) : null;
  const options = video
    ? ["Plant growth", "Water cycle", "Planet orbit"]
    : scholarLabs;
  function show(m: string) {
    M(m);
    V(1);
    P(false);
  }
  const practice = (
    <Btn secondary to={practicePath(w)}>
      Continue to practice
    </Btn>
  );
  return (
    <section className="stack">
      <h1>{video ? "Video library" : "Visual lab"}</h1>
      {w === "scholar" && (
        <label className="sc-media-select">
          {video ? "Animation" : "Experiment"}
          <select value={mode} onChange={(e) => show(e.target.value)}>
            {options.map((m) => (
              <option key={m} value={m}>
                {m}
                {video
                  ? " · " + Math.round(watch[m] || 0) + "% viewed"
                  : seen.includes(m)
                    ? " · Explored"
                    : ""}
              </option>
            ))}
          </select>
        </label>
      )}
      <div className="two-grid lab-layout">
        <Panel title={video ? "Choose an animation" : "Choose an experiment"}>
          {options.map((m) => (
            <button
              className={"record " + (mode === m ? "selected" : "")}
              key={m}
              onClick={() => show(m)}
              aria-pressed={mode === m}
            >
              <I n={video ? "play-circle" : "lightbulb"} />
              {m}
              <small>
                {video
                  ? Math.round(watch[m] || 0) + "% viewed"
                  : seen.includes(m)
                    ? "Explored"
                    : ""}
              </small>
            </button>
          ))}
        </Panel>
        <Panel title={mode}>
          {special || (
            <>
              {mode === "Plant growth" ? (
                <SeedDiagram stage={v} />
              ) : (
                <LabDiagram mode={mode} v={v} />
              )}
              <p>{labSummary(mode, v)}</p>
              <label>
                {mode === "Electric circuit"
                  ? "Resistance in ohms"
                  : mode === "Linear graph"
                    ? "Adjust slope"
                    : "Explore stages"}
                <input
                  type="range"
                  min={min}
                  max={max}
                  value={v}
                  onChange={(e) => {
                    V(+e.target.value);
                    P(false);
                    Save(seen.includes(mode) ? seen : [...seen, mode]);
                  }}
                />
              </label>
              <div className="tools">
                <button
                  className="btn"
                  onClick={() => {
                    if (v === max) V(min);
                    P(!playing);
                  }}
                >
                  <I n={playing ? "pause" : "play-fill"} />
                  {playing ? "Pause" : "Play animation"}
                </button>
                <button
                  className="chip"
                  onClick={() => {
                    V(min);
                    P(false);
                  }}
                >
                  Reset
                </button>
                <DictSelect
                  label="Speed"
                  value={speed}
                  items={["Normal", "Fast"]}
                  change={S}
                />
                {w === "scholar" && practice}
              </div>
            </>
          )}
          {(special || w !== "scholar") && practice}
        </Panel>
      </div>
    </section>
  );
}
