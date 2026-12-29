export function Landscape() {
  return (
    <svg
      className="ds-sky"
      viewBox="0 0 700 300"
      preserveAspectRatio="xMaxYMax slice"
      aria-hidden="true"
    >
      <circle cx="585" cy="156" r="121" fill="#fff" opacity=".42" />
      <circle
        cx="585"
        cy="156"
        r="134"
        fill="none"
        stroke="white"
        strokeWidth="2"
        strokeDasharray="5 9"
      />
      <path
        fill="white"
        opacity=".84"
        d="M365 80a19 19 0 0 1 20-17 29 29 0 0 1 56 0 18 18 0 0 1 19 17zM618 119a17 17 0 0 1 20-14 25 25 0 0 1 48 0 18 18 0 0 1 20 14z"
      />
      <path d="M285 300Q431 177 536 238T738 192V300" fill="#8ad9c0" />
      <path d="M376 300Q465 246 555 254T704 223V300" fill="#57bca9" />
      <path d="M445 300Q534 256 637 274T718 277V300" fill="#249f90" />
      <path
        d="M281 27q78 51 95 7c7-33-40-21-18 7q32 34 106 2"
        stroke="#368e88"
        strokeDasharray="4 6"
        strokeLinecap="round"
        strokeWidth="2"
        fill="none"
      />
      <g transform="translate(450 30) rotate(-17)">
        <path d="M0 4l53-4-29 35-4-16z" fill="#fff" />
        <path d="M20 19L53 0 28 24l-4 11z" fill="#75bfb9" />
      </g>
      {[
        [429, 139],
        [635, 65],
        [649, 179],
        [389, 204],
      ].map(([x, y]) => (
        <path
          key={x}
          transform={"translate(" + x + " " + y + ")"}
          d="M0-11Q1-1 10 0Q1 1 0 11Q-1 1-10 0Q-1-1 0-11"
          fill="#f5ae37"
        />
      ))}
    </svg>
  );
}
export function SubjectArt({ id }: { id: string }) {
  const art: Record<string, React.ReactNode> = {
    science: (
      <g transform="rotate(12 40 36)">
        <path
          d="M31 10h18v21l15 23q6 10-6 10H22q-12 0-6-10l15-23z"
          fill="white"
          stroke="#267966"
          strokeWidth="3"
        />
        <path
          d="M26 43q8-6 17-1t12 1l8 14q2 5-6 5H22q-7 0-4-6z"
          fill="#28bd92"
        />
        <rect x="26" y="6" width="28" height="8" rx="4" fill="#167c67" />
        <circle cx="30" cy="51" r="4" fill="#abf8d8" />
        <circle cx="43" cy="34" r="3" fill="#35c99e" />
        <circle cx="58" cy="19" r="4" fill="#43cea7" />
      </g>
    ),
    physics: (
      <g transform="rotate(-17 40 36)">
        <circle
          cx="40"
          cy="32"
          r="19"
          fill="#ffbf39"
          stroke="#cb741b"
          strokeWidth="2.5"
        />
        <path d="M33 53v-6h14v6q0 12-7 12t-7-12" fill="#84604e" />
        <path d="M32 53h16m-15 5h14" stroke="#fcf5d4" strokeWidth="3" />
        <path
          d="M36 46l-5-16 9 5 9-5-6 16"
          fill="none"
          stroke="#fff"
          strokeWidth="3"
        />
        <path
          d="M40 4v4M14 32h-5m62 0h-5M16 10l5 6m39 0 5-6"
          stroke="#e99627"
          strokeLinecap="round"
          strokeWidth="4"
        />
      </g>
    ),
    mathematics: (
      <g transform="rotate(12 40 36)">
        <rect x="17" y="8" width="44" height="58" rx="8" fill="#355bb6" />
        <rect x="17" y="5" width="44" height="57" rx="8" fill="#5783ed" />
        <rect x="23" y="12" width="32" height="13" rx="3" fill="#e6ffff" />
        {Array.from({ length: 9 }, (_, i) => (
          <rect
            key={i}
            x={23 + (i % 3) * 11}
            y={30 + Math.floor(i / 3) * 10}
            width="8"
            height="7"
            rx="2"
            fill={i === 8 ? "#ffce65" : "white"}
          />
        ))}
      </g>
    ),
  };
  return (
    <svg aria-hidden="true" viewBox="0 0 80 72">
      {art[id] ?? (
        <g transform="rotate(-9 40 36)">
          <path d="M8 17h64v41H8z" fill="currentColor" />
          <path
            d="M40 19Q29 10 13 13v39q14-3 27 5 12-8 27-5V13q-17-3-27 6"
            fill="white"
            stroke="currentColor"
            strokeWidth="2.5"
          />
          <path
            d="M40 19v38M20 24l12 3m-12 6 12 3m16-9 12-3m-12 12 12-3"
            stroke="currentColor"
            strokeWidth="3"
          />
          <path d="M48 14v32l5-6 5 4V12" fill="#ff9667" />
        </g>
      )}
    </svg>
  );
}
