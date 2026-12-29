import { useState } from "react";
import { SeedDiagram } from "../../src/art/SeedDiagram";
import { dialogue } from "../../src/curriculum/visuals";
type StudentWorld = "scholar";
import { useMine } from "../../src/store/local";
import { useSpeech } from "../../src/hooks/speech";
import { Btn, I } from "../../src/components/ui";
export function Comic({ w }: { w: StudentWorld }) {
  const [spread, S] = useMine("comicSpread", 0),
    [complete, C] = useMine("storyRead", false),
    [focus, F] = useState(false),
    voice = useSpeech(true, w === "scholar");
  const indices = [spread * 2, spread * 2 + 1];
  return (
    <div className="stack">
      <div className="comic-intro">
        <div>
          <div className="kicker">BIOLOGY · ILLUSTRATED SEQUENCE</div>
          <h1>From seed to seedling</h1>
          <p>
            {voice.caption ||
              "Follow the structural changes during germination."}
          </p>
        </div>
      </div>
      <div className={"comic-spread " + (focus ? "vertical" : "")}>
        {indices.map((i) => (
          <article className="comic-panel" key={i}>
            <SeedDiagram stage={i} />
            <div>
              <small>Panel {i + 1} / 6</small>
              <h2>{dialogue[i][0]}</h2>
              <p>{dialogue[i][1]}</p>
              <button
                className="chip"
                onClick={() =>
                  voice.speaking
                    ? voice.stop()
                    : voice.say(dialogue[i].join(". "))
                }
              >
                <I n="volume-up" />
                {voice.speaking ? "Stop narration" : "Read panel"}
              </button>
            </div>
          </article>
        ))}
      </div>
      <small role="status">{voice.status}</small>
      <progress value={spread + 1} max={3} aria-label="Reading progress" />
      <div className="tools">
        <button
          className="btn secondary"
          disabled={!spread}
          onClick={() => {
            voice.stop();
            S(spread - 1);
          }}
        >
          Previous spread
        </button>
        {spread < 2 ? (
          <button
            className="btn"
            onClick={() => {
              voice.stop();
              S(spread + 1);
            }}
          >
            Next spread
          </button>
        ) : (
          <button className="btn" onClick={() => C(true)} disabled={complete}>
            {complete ? "Chapter completed" : "Complete chapter"}
          </button>
        )}
        <button className="chip desktop-only" onClick={() => F(!focus)}>
          {focus ? "Side by side" : "Stack panels"}
        </button>
        <Btn secondary to={"/" + w + "/lesson"}>
          Return to lesson
        </Btn>
      </div>
    </div>
  );
}
