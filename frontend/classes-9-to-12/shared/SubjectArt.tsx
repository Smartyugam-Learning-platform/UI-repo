import { useEffect, useRef } from "react";

// A single scaled drawing for the large lesson plate and small subject tiles.
export function SubjectArt({
  subject,
  scienceGrade,
  featured = false,
}: {
  subject: string;
  scienceGrade?: string;
  featured?: boolean;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const g = ctx;
    g.setTransform(2, 0, 0, 2, 0, 0);
    g.clearRect(0, 0, 300, 220);
    const dna = subject === "NEET";
    const ink = featured ? "#fffaf0" : getComputedStyle(canvas).color;
    const accent = featured ? "#f2bc58" : ink;
    const light = featured ? "#87dec3" : "#ffffff";
    g.lineWidth = featured ? 2.5 : 5;
    g.lineJoin = g.lineCap = "round";
    function path(d: string, stroke = ink, fill = "") {
      const shape = new Path2D(d);
      if (fill) {
        g.fillStyle = fill;
        g.fill(shape);
      }
      if (stroke) {
        g.strokeStyle = stroke;
        g.stroke(shape);
      }
    }
    function dot(x: number, y: number, r: number, color: string) {
      g.beginPath();
      g.arc(x, y, r, 0, Math.PI * 2);
      g.fillStyle = color;
      g.fill();
    }
    function text(value: string, x: number, y: number, color = ink) {
      g.fillStyle = color;
      g.font = "600 16px 'DM Sans', sans-serif";
      g.fillText(value, x, y);
    }
    if (featured && !dna) {
      for (let x = 7; x < 300; x += 18)
        for (let y = 9; y < 220; y += 18) dot(x, y, 1.15, "#c3ffdf44");
    }
    if (dna) {
      g.translate(150, 110);
      g.rotate(0.63);
      for (let i = -185; i <= 185; i += 9) {
        const a = Math.sin(i / 36) * 56;
        path(
          "M" + -a + " " + i + "H" + a,
          i % 3 === 0 && i % 2 ? "#b6c7ff" : "#8494ea",
        );
        dot(a, i, 3.6, "#edd095");
        dot(-a, i, 3.6, "#cad4ff");
      }
      return;
    }
    if (scienceGrade === "6") {
      path("M118 36 182 17V183L118 202Z", light, "#73d3b533");
      for (const y of [73, 106, 139]) {
        path("M28 " + y + "h240m-12 -8 12 8 -12 8", accent);
      }
      text("Light", 35, 53, accent);
      text("Glass", 190, 183);
    } else if (scienceGrade === "7") {
      path("M25 92H270V129H25Z");
      for (let i = 0; i < 12; i++) {
        dot(43 + i * 19, 110, 8, i < 4 ? accent : i < 8 ? ink : light);
      }
      path("M83 66H220 M211 58 220 66 211 74", accent);
      text("Heat transfer", 102, 48);
      text("Hot", 24, 157, accent);
      text("Cold", 234, 157, light);
    } else if (scienceGrade === "9") {
      path("M56 32V173H265M53 32 56 23 60 32 M258 168 265 173 258 178");
      path("M56 173 241 48", accent);
      dot(241, 48, 5, accent);
      text("Distance", 70, 38);
      text("Time", 200, 199);
      text("v = d / t", 151, 145, light);
    } else if (scienceGrade === "8") {
      path("M29 150 149 103 271 150 151 199Z", light, "#22715e");
      path("M73 110 151 80 229 110 151 141Z", ink, "#ffe4a0");
      path("M73 110 151 141V180L73 149Z", ink, "#dfa145");
      path("M151 141 229 110V149L151 180Z", ink, "#ba7637");
      path("M151 20V99 M140 86 151 99 162 86", accent);
      path("M202 166H265", light);
      text("Force", 164, 43, accent);
      text("Area", 226, 187, light);
      text("P = F / A", 18, 67);
    } else if (subject === "Mathematics") {
      path(
        "M44 157H264 M250 149 264 157 250 165 M99 202V18 M90 31 99 18 108 31",
      );
      path("M43 191 251 34", accent);
      path("M129 126H219V58Z", light, featured ? "#27846c77" : "#ffffff88");
      dot(129, 126, 6, accent);
      dot(219, 58, 6, accent);
      if (featured) {
        text("y = mx + c", 135, 32);
        text("Δx", 165, 148);
        text("Δy", 229, 102);
      }
    } else if (subject === "Physics") {
      path("M134 174H53V60H121 M179 60H247V174H157 M134 148V200 M157 161V187");
      dot(150, 60, 30, accent);
      path("M132 42 168 78 M168 42 132 78", featured ? "#164b3e" : light);
      if (featured) {
        text("V = IR", 123, 124);
        text("+", 110, 166);
        text("−", 168, 166);
      }
    } else if (subject === "English") {
      path(
        "M150 65 Q99 27 43 41V162 Q104 150 150 186 Q196 150 257 162V41 Q201 27 150 65Z",
        ink,
        featured ? "#1c6453" : "#ffffff88",
      );
      path("M150 65V186");
      for (let y = 72; y < 145; y += 23)
        path(
          "M64 " + y + "q28 -2 64 13 M172 " + (y + 13) + "q36 -15 64 -13",
          y === 118 ? accent : ink,
        );
      path("M201 37V103L214 91 227 99V32Z", accent, accent);
    } else if (subject === "Biology" || (subject === "Science" && featured)) {
      path(
        "M91 169Q19 50 253 18 Q248 204 91 169Z",
        ink,
        featured ? "#27846c" : "#ffffff99",
      );
      path(
        "M52 204 226 44 M116 144 125 72 M149 115 155 56 M116 144 196 138 M149 115 221 106",
        accent,
      );
      if (featured) {
        text("Veins", 29, 69);
        path("M68 76 124 98", light);
      }
    } else {
      path(
        "M112 26H188 M127 26V89L63 176Q53 194 78 194H222Q247 194 237 176L173 89V26",
      );
      path("M114 128Q142 107 188 129L222 179H78Z", ink, ink);
      dot(121, 155, 10, light);
      dot(172, 151, 6, light);
      dot(138, 93, 6, ink);
      dot(158, 63, 5, ink);
    }
  }, [subject, scienceGrade, featured]);
  return (
    <canvas
      className={"subject-art" + (featured ? " featured-art" : "")}
      ref={ref}
      width={600}
      height={440}
      aria-hidden="true"
    />
  );
}
