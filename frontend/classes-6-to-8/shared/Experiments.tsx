import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { I } from "../../src/components/ui";
import { experiments, type Experiment } from "./catalogue";
import { ActivityHeader, include, useStudio } from "./Studio";
import { dialogue, parts } from "./visuals";
import { SeedDiagram } from "./SeedDiagram";
const cycle = [
  "Sunlight warms water and turns some of it into vapour.",
  "Cooling vapour gathers into cloud droplets.",
  "Water droplets fall as rain.",
  "Water collects in lakes and rivers.",
];
const points = [
  [9, 53],
  [33, 51],
  [78, 24],
  [64, 60],
];
const videos: Experiment[] = ["plant", "water", "orbit"];
const interactive = (Object.keys(experiments) as Experiment[]).filter(
  (k) => !videos.includes(k),
);
const stops: Partial<Record<Experiment, number>> = {
  plant: 5,
  water: 3,
  orbit: 12,
};
const label = (mode: Experiment, v: number) =>
  mode === "plant"
    ? dialogue[v][1]
    : mode === "water"
      ? cycle[v]
      : mode === "orbit"
        ? Math.round((100 * v) / 12) + "% of one orbit"
        : mode === "circuit"
          ? "6 V ÷ " + v + " Ω = " + (6 / v).toFixed(2) + " A"
          : mode === "graph"
            ? "y = " + v + "x. Each step of 1 along x changes y by " + v + "."
            : mode === "cell" && v
              ? parts[v - 1].join(" · ")
              : "";
export function Diagram({
  mode,
  value: v,
  height = 4,
  select,
}: {
  mode: Experiment;
  value: number;
  height?: number;
  select?: (i: number) => void;
}) {
  if (mode === "plant") return <SeedDiagram stage={v} />;
  const angle = (v * Math.PI) / 6;
  return (
    <div className="ds-diagram">
      <svg
        viewBox="0 0 400 212"
        role="img"
        aria-label={experiments[mode] + " · " + label(mode, v)}
        fill="#154844"
        textAnchor="middle"
      >
        {mode === "circuit" && (
          <>
            <path
              d="M187 162H55V47H345V162H213"
              fill="none"
              stroke="#245751"
              strokeWidth="5"
              strokeLinejoin="round"
            />
            <path d="M188 140v44m24-33v22" stroke="#245751" strokeWidth="6" />
            <text x="200" y="199">
              6 V
            </text>
            <rect
              x="140"
              y="24"
              width="120"
              height="46"
              rx="9"
              fill="#ffce7d"
            />
            <text x="200" y="53">
              {v} Ω
            </text>
            <circle cx="345" cy="106" r="23" fill="#153d45" />
            <circle
              cx="345"
              cy="106"
              r="19"
              fill="#ffc34a"
              opacity={0.2 + 0.8 / v}
            />
            <text x="200" y="116" fontSize="24">
              {(6 / v).toFixed(2)} A
            </text>
          </>
        )}
        {mode === "graph" && (
          <>
            {Array.from({ length: 9 }, (_, i) => (
              <path
                key={i}
                d={
                  "M" +
                  (120 + i * 20) +
                  " 26v160 M120 " +
                  (26 + i * 20) +
                  "h160"
                }
                stroke="#bfdad8"
              />
            ))}
            <path
              d="M100 106h200m-100-97v194"
              stroke="#224747"
              strokeWidth="2"
            />
            <text x="315" y="111">
              x
            </text>
            <text x="215" y="19">
              y
            </text>
            <path
              d={
                "M" +
                (200 - 80 / Math.max(1, Math.abs(v))) +
                " " +
                (106 + 80 * Math.sign(v)) +
                "L" +
                (200 + 80 / Math.max(1, Math.abs(v))) +
                " " +
                (106 - 80 * Math.sign(v))
              }
              stroke="#2763da"
              strokeWidth="4"
            />
            <circle cx="220" cy={106 - 20 * v} r="5" fill="#db6628" />
            <text x="66" y="48">
              y = {v}x
            </text>
          </>
        )}
        {mode === "orbit" && (
          <>
            <ellipse
              cx="200"
              cy="106"
              rx="157"
              ry="85"
              fill="none"
              stroke="#82b4bb"
              strokeWidth="2"
              strokeDasharray="6 4"
            />
            <circle cx="200" cy="106" r="34" fill="#ffba39" />
            <circle
              cx={200 + 157 * Math.cos(angle)}
              cy={106 + 85 * Math.sin(angle)}
              r="14"
              fill="#4280d0"
            />
          </>
        )}
        {mode === "geometry" && (
          <>
            <rect
              x={200 - v * 11}
              y={106 - height * 11}
              width={22 * v}
              height={22 * height}
              rx="2"
              stroke="#057b6d"
              strokeWidth="3"
              fill="#8ee1cc"
            />
            <text x="200" y={100 - height * 11}>
              {v} cm
            </text>
            <text x={229 + 11 * v} y="112">
              {height} cm
            </text>
          </>
        )}
        {mode === "cell" && (
          <>
            <rect
              x="22"
              y="18"
              width="356"
              height="176"
              rx="58"
              fill="#b2e79a"
              stroke="#40815a"
              strokeWidth="14"
            />
            <ellipse cx="255" cy="125" rx="84" ry="54" fill="#84d2e1" />
            <circle cx="130" cy="106" r="41" fill="#aa92da" />
            {[90, 214, 310].map((x) => (
              <ellipse key={x} cx={x} cy="50" rx="27" ry="15" fill="#249263" />
            ))}
          </>
        )}
        {mode === "water" && (
          <>
            <circle cx="69" cy="54" r="30" fill="#ffbf48" />
            <path d="M0 151Q107 118 200 151T400 151V212H0" fill="#6fc6e1" />
            <g fill={v === 1 ? "#82acc6" : "#b8dce9"}>
              <ellipse cx="265" cy="56" rx="80" ry="24" />
              <circle cx="288" cy="42" r="31" />
              <circle cx="243" cy="45" r="29" />
            </g>
            {v === 0 && (
              <path
                d="M108 130q16-15 8-31t12-34m-13 1 14-3v15M159 141q13-13 7-31t12-29"
                fill="none"
                stroke="#17969b"
                strokeWidth="4"
              />
            )}
            {v === 2 &&
              Array.from({ length: 7 }, (_, i) => (
                <path
                  key={i}
                  d={
                    "M" + (207 + i * 20) + " " + (85 + (i % 2) * 24) + "l-10 23"
                  }
                  stroke="#3285c0"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              ))}
            <text x="198" y="193">
              {
                ["Evaporation", "Condensation", "Precipitation", "Collection"][
                  v
                ]
              }
            </text>
          </>
        )}
      </svg>
      {mode === "cell" &&
        select &&
        points.map(([x, y], i) => (
          <button
            key={i}
            style={{ left: x + "%", top: y + "%" }}
            aria-label={parts[i][0]}
            aria-pressed={v === i + 1}
            onClick={() => select(i + 1)}
          >
            {i + 1}
          </button>
        ))}
    </div>
  );
}

function Library({ video = false }: { video?: boolean }) {
  const { lesson, book, update, url, params, go } = useStudio();
  const choices = video ? videos : (Object.keys(experiments) as Experiment[]);
  const selected = params.get("experiment") as Experiment;
  const mode = choices.includes(selected)
    ? selected
    : lesson?.lab && choices.includes(lesson.lab)
      ? lesson.lab
      : choices[0];
  // Resume old video links from the shared activity and preserve their best progress.
  const key = "lab:" + mode;
  const legacyKey = "video:" + mode;
  const checkpoint = book.checkpoints[key] ?? book.checkpoints[legacyKey];
  const furthest = Math.max(
    checkpoint?.furthest ?? 0,
    book.checkpoints[legacyKey]?.furthest ?? 0,
  );
  const max = stops[mode],
    animated = max !== undefined;
  const initial =
    mode === "circuit" ? 3 : mode === "graph" ? 1 : mode === "geometry" ? 5 : 0;
  const v = checkpoint?.position ?? initial,
    height = book.checkpoints.height?.position ?? 4;
  const [playing, setPlaying] = useState(false),
    [fast, setFast] = useState(false);
  const finished = book.labs.includes(key) || book.labs.includes(legacyKey);
  function adjust(position: number, h = height, reset = false) {
    const complete =
      !reset && (animated ? position === max : mode !== "cell" || position > 0);
    const checkpoints = {
      ...book.checkpoints,
      [key]: {
        position,
        furthest: Math.max(position, furthest),
      },
    };
    if (mode === "geometry") checkpoints.height = { position: h, furthest: h };
    update(
      {
        checkpoints,
        labs: complete && !finished ? include(book.labs, key) : book.labs,
      },
      complete ? "lab" : undefined,
    );
  }
  useEffect(() => {
    if (!playing || !max) return;
    const timer = setTimeout(
      () => {
        adjust(v + 1);
        if (v + 1 === max) setPlaying(false);
      },
      fast ? 650 : 1600,
    );
    return () => clearTimeout(timer);
  });
  function slider(
    name: string,
    min: number,
    max: number,
    value: number,
    change: (x: number) => void,
  ) {
    return (
      <label>
        {!animated && (
          <span>
            {name} · {value}
          </span>
        )}
        <input
          aria-label={name}
          type="range"
          min={min}
          max={max}
          value={value}
          onChange={(e) => {
            setPlaying(false);
            change(+e.target.value);
          }}
        />
      </label>
    );
  }
  const options = [
    { title: "Experiments", keys: interactive },
    { title: "Animations", keys: videos },
  ];
  const icons: Record<Experiment, string> = {
    plant: "flower1",
    orbit: "globe2",
    water: "droplet",
    cell: "grid",
    circuit: "lightning-charge",
    geometry: "bounding-box",
    graph: "graph-up",
  };
  function switchTo(activity: Experiment) {
    if (mode === activity) return;
    const target = new URL(url("lab", lesson), location.href);
    target.searchParams.set("experiment", activity);
    go(target.pathname + target.search);
  }
  return (
    <>
      <ActivityHeader
        title="Visual lab"
        topic={lesson && "From " + lesson.title}
      />
      <div className="ds-lab">
        <nav className="ds-library ds-card" aria-label="Visual activities">
          {options.map(({ title, keys }) => (
            <div key={title}>
              <h2>{title}</h2>
              {keys.map((k) => (
                <button
                  key={k}
                  aria-pressed={mode === k}
                  onClick={() => switchTo(k)}
                >
                  <I n={icons[k]} />
                  {experiments[k]}
                  <I
                    n={
                      book.labs.includes("lab:" + k) ||
                      book.labs.includes("video:" + k)
                        ? "check-circle-fill"
                        : videos.includes(k)
                          ? "play-circle"
                          : "chevron-right"
                    }
                  />
                </button>
              ))}
            </div>
          ))}
        </nav>
        <section className="ds-card ds-player">
          <div className="ds-between ds-player-head">
            <h2>{experiments[mode]}</h2>
            <label className="ds-pick">
              <span className="sr-only">Choose an experiment or animation</span>
              <select
                value={mode}
                onChange={(e) => switchTo(e.target.value as Experiment)}
              >
                {options.map(({ title, keys }) => (
                  <optgroup key={title} label={title}>
                    {keys.map((k) => (
                      <option key={k} value={k}>
                        {experiments[k]}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </label>
            {finished && (
              <small>
                <I n="check-circle-fill" /> Completed
              </small>
            )}
          </div>
          <div className="ds-stage-art">
            <Diagram
              mode={mode}
              value={v}
              height={height}
              select={(i) => adjust(i)}
            />
          </div>
          <div className="ds-lab-caption" aria-live="polite">
            {mode === "geometry" ? (
              <strong>
                Area · {v * height} cm² &nbsp; Perimeter · {2 * (v + height)} cm
              </strong>
            ) : mode === "cell" && !v ? (
              "Select a number to explore the plant cell."
            ) : (
              label(mode, v)
            )}
          </div>
          {mode === "circuit" && slider("Resistance in ohms", 1, 12, v, adjust)}
          {mode === "graph" && slider("Adjust slope", -4, 4, v, adjust)}
          {mode === "geometry" && (
            <div className="ds-dimensions">
              {slider("Width (cm)", 1, 10, v, adjust)}
              {slider("Height (cm)", 1, 7, height, (h) => adjust(v, h))}
            </div>
          )}
          {mode === "cell" && (
            <div className="ds-parts">
              {parts.map(([name], i) => (
                <button
                  key={name}
                  aria-pressed={v === i + 1}
                  className="ds-btn ds-light"
                  onClick={() => adjust(i + 1)}
                >
                  {i + 1}. {name}
                </button>
              ))}
            </div>
          )}
          {animated && (
            <div className="ds-playback">
              <div className="ds-timeline">
                <div className="ds-between">
                  <strong>
                    {mode === "plant"
                      ? dialogue[v][0]
                      : "Stage " + (v + 1) + " of " + (max + 1)}
                  </strong>
                  <small>
                    Current {Math.round((100 * v) / max)}% · Furthest{" "}
                    {Math.round((100 * furthest) / max)}%
                  </small>
                </div>
                {slider("Explore stages", 0, max, v, adjust)}
              </div>
              <button
                className="ds-btn"
                onClick={() => {
                  if (v === max) adjust(0);
                  setPlaying(!playing);
                }}
              >
                <I n={playing ? "pause-fill" : "play-fill"} />
                <span>
                  {playing ? "Pause" : v === max ? "Replay" : "Play"}
                  <span className="ds-wide">
                    {!playing && v !== max ? " animation" : ""}
                  </span>
                </span>
              </button>
              <label className="ds-speed">
                <span>Speed</span>
                <select
                  value={fast ? "fast" : "normal"}
                  onChange={(e) => setFast(e.target.value === "fast")}
                >
                  <option value="normal">Normal</option>
                  <option value="fast">Fast</option>
                </select>
              </label>
            </div>
          )}
          <div className="ds-between ds-lab-bottom">
            <button
              className="ds-link"
              onClick={() => {
                setPlaying(false);
                adjust(initial, 4, true);
              }}
            >
              <I n="arrow-counterclockwise" />
              <span>
                Reset
                <span className="ds-wide">
                  {mode === "geometry"
                    ? " rectangle"
                    : mode === "cell"
                      ? " label"
                      : ""}
                </span>
              </span>
            </button>
            {!finished && (
              <small>
                {animated
                  ? "Finish the animation to complete it."
                  : "Try the controls to complete it."}
              </small>
            )}
            <Link className="ds-btn" to={url("practice", lesson)}>
              <span className="ds-wide">Continue to practice</span>
              <span className="ds-narrow">Practice</span>
              <I n="arrow-right" />
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
export function Lab() {
  return <Library />;
}
export function Videos() {
  return <Library video />;
}
