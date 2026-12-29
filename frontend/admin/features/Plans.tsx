import { useLocal } from "../store/local";
import { Panel } from "../components/ui";

export const plans = [
  {
    name: "Explorer",
    price: "Free",
    icon: "compass",
    items: ["One learner", "Illustrated lessons", "Practice quizzes"],
  },
  {
    name: "Studio Plus",
    price: "₹199",
    icon: "lightbulb",
    items: [
      "One learner",
      "Visual labs and tutor",
      "Revision and exam practice",
    ],
  },
];
export type Selections = Record<string, { name: string; plan: string }>;
export function Plans() {
  const [choices] = useLocal<Selections>("planSelections", {});
  const list = Object.values(choices);
  return (
    <section className="stack">
      <h1>Subscriptions</h1>
      <p>
        Demo plan selections by account. These counts include free selections
        and exclude accounts that haven’t chosen a plan.
      </p>
      <div className="metric-grid">
        {plans.map((p) => (
          <div className="metric" key={p.name}>
            <small>{p.name}</small>
            <strong>{list.filter((i) => i.plan === p.name).length}</strong>
          </div>
        ))}
      </div>
      <Panel title="Selected plans">
        {list.length ? (
          list.map((entry, i) => (
            <div className="record" key={i}>
              {entry.name}
              <strong>{entry.plan}</strong>
            </div>
          ))
        ) : (
          <p>No selections yet.</p>
        )}
      </Panel>
    </section>
  );
}
