import { useEffect, useRef } from "react";
export function Chart({
  values,
  labels,
  title,
}: {
  values: number[];
  labels: string[];
  title: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null),
    data = JSON.stringify({ values, labels });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    function draw() {
      if (!el) return;
      const ctx = el.getContext("2d");
      if (!ctx) return;
      const w = el.clientWidth || 300,
        h = 165,
        d = devicePixelRatio || 1;
      el.width = w * d;
      el.height = h * d;
      ctx.scale(d, d);
      const { values, labels } = JSON.parse(data) as {
        values: number[];
        labels: string[];
      };
      const color = (key: string) =>
        getComputedStyle(el)
          .getPropertyValue("--" + key)
          .trim();
      const max = Math.max(...values, 1),
        unit = w / values.length;
      ctx.font = "12px system-ui";
      ctx.textAlign = "center";
      [0, 1, 2, 3].forEach((i) => {
        ctx.fillStyle = color("line");
        ctx.fillRect(0, 20 + i * 37, w, 1);
      });
      values.forEach((v, i) => {
        const x = (i + 0.5) * unit,
          bh = (93 * v) / max;
        ctx.fillStyle = color(i % 2 ? "chart-alt" : "green");
        ctx.beginPath();
        ctx.roundRect(x - unit * 0.22, 132 - bh, unit * 0.44, bh, 4);
        ctx.fill();
        ctx.fillStyle = color("ink");
        ctx.fillText(String(v), x, 125 - bh);
        ctx.fillText(labels[i], x, 154, unit - 3);
      });
    }
    const o = new ResizeObserver(draw);
    o.observe(el);
    draw();
    return () => o.disconnect();
  }, [data]);
  return (
    <figure>
      <figcaption>{title}</figcaption>
      <canvas
        className="bar-chart"
        ref={ref}
        role="img"
        aria-label={
          title + ". " + labels.map((l, i) => l + " " + values[i]).join(", ")
        }
      />
    </figure>
  );
}
