import { useMine, useStore } from "../../src/store/local";
import { I, Meter, Panel } from "../../src/components/ui";
import { score, type Attempt } from "./Assessment";

export function Achievements() {
  const { profile } = useStore();
  const [lessons] = useMine<string[]>("completed", []);
  const [attempts] = useMine<Attempt[]>("attempts", []);
  const [experiments] = useMine<string[]>("experiments", []);
  const [reading] = useMine("storyRead", false);
  const goals: [string, number, number][] = [
    ["Complete your first lesson", lessons.length, 1],
    ["Finish six lessons", lessons.length, 6],
    [
      "Study three subjects",
      new Set(lessons.map((k) => k.split("-")[0])).size,
      3,
    ],
    ["Finish an illustrated chapter", Number(reading), 1],
    ["Explore two visual lessons", experiments.length, 2],
    ["Submit three assessments", attempts.length, 3],
    [
      "Answer a full set correctly",
      attempts.filter((a) => score(a) === a.items.length).length,
      1,
    ],
  ];
  return (
    <section className="stack">
      {profile.world !== "scholar" && <h1>Achievements</h1>}
      <Panel
        title={
          goals.filter(([, n, target]) => n >= target).length +
          " of " +
          goals.length +
          " milestones reached"
        }
      >
        {goals.map(([title, n, target]) => (
          <div className="line-item" key={title}>
            <I n={n >= target ? "check-circle-fill" : "circle"} />
            <Meter label={title} value={Math.min(100, (n / target) * 100)} />
          </div>
        ))}
      </Panel>
    </section>
  );
}
