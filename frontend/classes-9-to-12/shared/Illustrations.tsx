import { useId } from "react";

const ridge = new URL("./ridge.svg", import.meta.url).href;

export function LessonGraphic() {
  return <img className="sch-ridge" src={ridge} alt="" />;
}

function Botany() {
  return (
    <>
      <rect width="280" height="120" fill="#14544e" />
      <circle cx="130" cy="55" r="48" fill="#eab955" />
      {[
        [-20, 4, 65, "#0a3b3b"],
        [75, 14, 24, "#29836a"],
        [206, -12, -43, "#103e39"],
        [306, 27, -74, "#369371"],
        [130, 29, 50, "#102f32"],
        [21, 50, -27, "#157363"],
      ].map(([x, y, r, color]) => (
        <g
          key={x}
          transform={"translate(" + x + " " + y + ") rotate(" + r + ")"}
          fill={color as string}
        >
          <path d="M0 0Q-66 65 0 124 66 69 0 0" />
          <path
            d="M0 11v125M-21 43 0 65l21-22M-15 32 0 46l15-14M-26 62 0 87l26-25M-23 81 0 104l23-23"
            stroke="#e0d987"
            opacity=".67"
            fill="none"
          />
        </g>
      ))}
    </>
  );
}

function Orbit() {
  const id = useId();
  return (
    <>
      <defs>
        <radialGradient id={id} cx=".84" cy=".18" r=".83">
          <stop stopColor="#ffdc91" />
          <stop offset=".42" stopColor="#e7804d" />
          <stop offset=".76" stopColor="#943f42" />
          <stop offset="1" stopColor="#392b42" />
        </radialGradient>
      </defs>
      <rect width="280" height="120" fill="#182c4b" />
      <path
        d="M-10 98Q169-65 290 24M-5 102Q169-61 290 28M-5 106Q169-57 290 32"
        stroke="#53627c"
        strokeWidth=".6"
        fill="none"
      />
      <path
        d="M35 44h2m6 59h2m94-87h2m60 77h3m34-19h2m-9-55h2M93 30h3m67 75h1M61 92h1M51 16h1m8 12h1m137 7h2m-85 66h2M254 56h1"
        stroke="#ffe9b9"
        strokeWidth="2"
      />
      <circle cx="72" cy="53" r="8" fill="#68a1ae" />
      <circle cx="215" cy="85" r="3" fill="#ffdc91" />
      <g transform="translate(144 62) rotate(-22)" stroke="#f7c38b" fill="none">
        <ellipse rx="99" ry="14" />
        <ellipse rx="90" ry="11" strokeWidth="4" />
        <circle r="43" fill={"url(#" + id + ")"} stroke="none" />
        <path d="M-99 0a99 14 0 0 0 198 0" />
        <path d="M-90 0a90 11 0 0 0 180 0" strokeWidth="4" />
        <path d="M-82 0a82 8 0 0 0 164 0" />
      </g>
    </>
  );
}

function Geometry() {
  return (
    <>
      <rect width="280" height="120" fill="#b84e2e" />
      <path
        d="M0 20h280M0 60h280M0 100h280M20 0v120M60 0v120M100 0v120M140 0v120M180 0v120M220 0v120M260 0v120"
        stroke="#ffc580"
        opacity=".38"
      />
      <circle cx="140" cy="59" r="68" fill="none" stroke="#fcce91" />
      <path
        d="m15 120 125-91 108 91M70 86l117-56m4 54L91 26"
        fill="none"
        stroke="#ffe8c6"
      />
      {[
        [140, 35],
        [107, 53],
        [173, 53],
        [140, 71],
        [140, -1],
      ].map(([x, y]) => (
        <g key={x + "-" + y} transform={"translate(" + x + " " + y + ")"}>
          <path d="M0 0 33 18 0 36-33 18Z" fill="#ffe0a9" />
          <path d="M-33 18 0 36v35l-33-18Z" fill="#fa9c46" />
          <path d="M33 18 0 36v35l33-18Z" fill="#713930" />
        </g>
      ))}
    </>
  );
}

function Library() {
  return (
    <>
      <rect width="280" height="120" fill="#663441" />
      <circle cx="144" cy="61" r="48" fill="#bd6053" />
      <g fill="none" stroke="#e7ae77" strokeWidth=".9">
        {[0, 13, 26, 39, 52, 65].map((x) => (
          <path
            key={x}
            d={
              "M" +
              (x - 8) +
              " 120V55q0-46 46-66M" +
              (288 - x) +
              " 120V55q0-46-46-66"
            }
          />
        ))}
      </g>
      <g transform="rotate(-6 141 61)">
        <path
          d="m60 45 80 8 81-8v52l-81 5-80-5Z"
          fill="#361e2c"
          stroke="#e39d5f"
          strokeWidth="4"
        />
        <path
          d="M140 54Q119 37 69 39v53q41-3 71 9 34-12 72-9V39q-50-2-72 15"
          fill="#efa969"
        />
        <path
          d="M140 54Q124 34 79 29v58q32 0 61 14 24-12 62-14V29q-40 2-62 25"
          fill="#f3cc95"
        />
        <path
          d="M140 54Q135 31 90 20v60q29 0 50 21 23-24 51-22V20q-44 11-51 34"
          fill="#fff1c7"
        />
        <path d="M140 54v47" stroke="#c98554" strokeWidth="2" />
        <path d="M148 95v19l7-7 6 3V86Z" fill="#d44e30" />
      </g>
    </>
  );
}

function Computing() {
  return (
    <>
      <rect width="280" height="120" fill="#1b505f" />
      <path
        d="m118 38-25 22 25 22m44-44 25 22-25 22M150 25l-20 70"
        stroke="#f6cc85"
        strokeWidth="8"
        fill="none"
      />
    </>
  );
}

export function subjectArt(name: string) {
  const subject = name.trim().toLowerCase();
  if (subject.includes("computer") || subject.includes("coding"))
    return "computing";
  if (subject.includes("math")) return "maths";
  if (subject.includes("physics")) return "physics";
  if (subject.includes("chemistry")) return "chemistry";
  if (subject.includes("biology") || subject.includes("botany"))
    return "biology";
  if (subject.includes("english") || subject.includes("tamil"))
    return "language";
  if (subject === "science") return "science";
  return "book";
}

function Chemistry() {
  return (
    <>
      <rect width="280" height="120" fill="#864037" />
      <circle cx="141" cy="62" r="52" fill="#ba5840" />
      <g fill="none" stroke="#f6b969" strokeWidth="1.5" opacity=".7">
        <path d="m9 11 25-14 25 14v29L34 54 9 40Zm50 29 25 14v29L59 97 34 83V54m25 43v23m164-96 25 14v29l-25 14-25-14V38Zm25 43 25 14v29l-25 14-25-14V81m0-57V0" />
      </g>
      <g stroke="#ffeac3" strokeWidth="4" strokeLinejoin="round">
        <path
          d="M128 18v31L98 96q-4 8 6 8h72q10 0 6-8l-30-47V18M122 18h36"
          fill="#68352e"
        />
        <path
          d="M116 71q11-7 24 0t23-1l17 30h-80Z"
          fill="#eda24f"
          stroke="none"
        />
      </g>
      <g fill="#ffe8ac">
        <circle cx="133" cy="81" r="5" />
        <circle cx="151" cy="90" r="3" />
        <circle cx="142" cy="60" r="4" />
        <circle cx="134" cy="46" r="2" />
        <circle cx="84" cy="54" r="4" />
        <circle cx="223" cy="81" r="4" />
      </g>
    </>
  );
}

function Biology() {
  return (
    <>
      <rect width="280" height="120" fill="#215966" />
      <circle cx="142" cy="56" r="77" fill="#153f4c" />
      <g transform="rotate(-33 140 60)">
        {Array.from({ length: 17 }, (_, i) => {
          const half = Math.cos((i * Math.PI) / 8) * 30;
          return (
            <path
              key={i}
              d={"M" + (140 - half) + " " + (i * 10 - 20) + "h" + 2 * half}
              stroke="#f6e6be"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          );
        })}
        <g strokeWidth="8" fill="none">
          <path d="M110-20c0 40 60 40 60 80s-60 40-60 80" stroke="#eda460" />
          <path d="M170-20c0 40-60 40-60 80s60 40 60 80" stroke="#67b9a1" />
        </g>
      </g>
    </>
  );
}

const covers = {
  science: Botany,
  chemistry: Chemistry,
  biology: Biology,
  physics: Orbit,
  maths: Geometry,
  language: Library,
  book: Library,
  computing: Computing,
};

export function SubjectCover({ art }: { art: ReturnType<typeof subjectArt> }) {
  const Cover = covers[art];
  return (
    <svg
      aria-hidden="true"
      className="sch-cover"
      viewBox="0 0 280 120"
      preserveAspectRatio="xMidYMid slice"
    >
      <Cover />
    </svg>
  );
}
