import { useEffect, useRef } from "react";
import { dialogue } from "../curriculum/visuals";

// Six fixed stages shared by the narrated sequence and the growth simulation.
export function SeedDiagram({ stage }: { stage: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const g = ref.current?.getContext("2d");
    if (!g) return;
    g.setTransform(2, 0, 0, 2, 0, 0);
    g.fillStyle = "#f5f8f5";
    g.fillRect(0, 0, 500, 224);
    g.fillStyle = "#ebe7de";
    g.fillRect(0, 130, 500, 94);
    function oval(
      x: number,
      y: number,
      rx: number,
      ry: number,
      angle: number,
      color: string,
    ) {
      g!.beginPath();
      g!.ellipse(x, y, rx, ry, angle, 0, Math.PI * 2);
      g!.fillStyle = color;
      g!.fill();
    }
    function line(
      x: number,
      y: number,
      x2: number,
      y2: number,
      color: string,
      width = 1,
    ) {
      g!.strokeStyle = color;
      g!.lineWidth = width;
      g!.beginPath();
      g!.moveTo(x, y);
      g!.lineTo(x2, y2);
      g!.stroke();
    }
    function label(text: string, x: number, y: number, right = false) {
      const dx = right ? 375 : 126;
      line(x, y, dx, y, "#63766c");
      g!.fillStyle = "#25332c";
      g!.font = "500 15px system-ui";
      g!.textAlign = right ? "left" : "right";
      g!.fillText(text, dx + (right ? 6 : -6), y + 5);
    }
    if (stage < 4) {
      const r = stage === 0 ? 37 : 45;
      oval(250, 129, r, 26, -0.23, "#93633e");
      oval(250, 129, r - 5, 21, -0.23, "#f5d89e");
      oval(270, 133, 13, 6, 0.46, "#57734b");
      label("Seed coat", 222, 118);
      label("Embryo", 270, 133, true);
      if (stage === 1 || stage === 2)
        label(stage === 1 ? "Water uptake" : "Stored food", 245, 144);
    }
    if (stage >= 3) {
      const x = stage === 3 ? 281 : 250;
      line(x, 135, 255, 202, "#927858", 3);
      for (let i = 1; i < 4; i++) {
        const y = 135 + i * 14;
        line(
          x + ((255 - x) * i * 14) / 67,
          y,
          255 + (i % 2 ? 24 : -20),
          y + 14,
          "#927858",
          2,
        );
      }
      label(stage === 3 ? "Radicle" : "Root", 260, 181);
    }
    if (stage >= 4) {
      line(250, 138, 250, stage === 5 ? 32 : 83, "#496d49", 5);
      oval(216, 87, 41, 14, 0.5, "#618a6b");
      oval(284, 87, 41, 14, -0.5, "#426e56");
      label("Leaf", 210, 87);
      label("Stem", 250, 119, true);
      if (stage === 5) {
        for (let i = 0; i < 6; i++)
          oval(
            250 + Math.cos((i * Math.PI) / 3) * 13,
            32 + Math.sin((i * Math.PI) / 3) * 13,
            11,
            7,
            (i * Math.PI) / 3,
            "#a7667d",
          );
        oval(250, 32, 9, 9, 0, "#eac379");
        label("Flower", 275, 32, true);
      }
    }
  }, [stage]);
  return (
    <canvas
      className="art"
      width={1000}
      height={448}
      role="img"
      aria-label={dialogue[stage][0]}
      ref={ref}
    />
  );
}
