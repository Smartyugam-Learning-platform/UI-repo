import { useState } from "react";
import { parts } from "../../src/curriculum/visuals";
export function CellLab({ onComplete }: { onComplete: () => void }) {
  const [active, A] = useState(-1);
  return (
    <div className="stack">
      <p>Select a structure to explore its function.</p>
      <div className="cell-diagram">
        <div className="cell-vacuole" />
        <div className="cell-nucleus" />
        <div className="chloroplast one" />
        <div className="chloroplast two" />
        {parts.map(([n], i) => (
          <button
            key={n}
            aria-label={n}
            className={"cell-label cell-" + i}
            onClick={() => {
              A(i);
              onComplete();
            }}
          >
            {i + 1}
          </button>
        ))}
      </div>
      <div className="tools">
        {parts.map(([n], i) => (
          <button
            key={n}
            className={"chip " + (active === i ? "selected" : "")}
            onClick={() => {
              A(i);
              onComplete();
            }}
          >
            {i + 1}. {n}
          </button>
        ))}
      </div>
      <p role="status">
        {active < 0
          ? "Explore the four labelled parts of a plant cell."
          : parts[active][1]}
      </p>
      <button className="chip" onClick={() => A(-1)}>
        Reset labels
      </button>
    </div>
  );
}
export function Geometry({ onComplete }: { onComplete: () => void }) {
  const [a, A] = useState(4),
    [b, B] = useState(3);
  return (
    <div className="stack">
      <p>Change the side lengths and compare area with perimeter.</p>
      <div className="geo-board">
        <div style={{ width: a * 18, height: b * 18 }} />
      </div>
      <label>
        Width · {a} units
        <input
          type="range"
          min="1"
          max="10"
          value={a}
          onChange={(e) => {
            A(+e.target.value);
            onComplete();
          }}
        />
      </label>
      <label>
        Height · {b} units
        <input
          type="range"
          min="1"
          max="8"
          value={b}
          onChange={(e) => {
            B(+e.target.value);
            onComplete();
          }}
        />
      </label>
      <p>
        Area = {a} × {b} = {a * b} square units. Perimeter = 2 × ({a} + {b}) ={" "}
        {2 * (a + b)} units.
      </p>
      <button
        className="chip"
        onClick={() => {
          A(4);
          B(3);
        }}
      >
        Reset rectangle
      </button>
    </div>
  );
}
