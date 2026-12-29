import { useState } from "react";
import { useLocal, useStore } from "../store/local";
import { useWorkflow } from "../data/workflows";
import { Panel } from "../components/ui";

type Issue = {
  id?: string;
  title: string;
  category?: string;
  status: string;
  created?: number;
  reply?: string;
};
export function Issues() {
  const [issues, save] = useLocal<Issue[]>("issues", [
      { title: "Check the unit label in circuit practice", status: "Open" },
    ]),
    [reply, edit] = useState<Record<string, string>>({}),
    { notice } = useStore(),
    { log } = useWorkflow();
  return (
    <div className="stack">
      <Panel title="Reported issues">
        {!issues.length && <p>No issues reported.</p>}
        {issues.map((it, i) => {
          const key = it.id ?? "previous-" + i;
          return (
            <article key={key} className="issue-item">
              <div className="row spread">
                <strong>{it.category ?? "Lesson content"}</strong>
                <span className="status">{it.status}</span>
              </div>
              <p>{it.title}</p>
              <small>
                {it.created
                  ? new Date(it.created).toLocaleString()
                  : "Demo report"}{" "}
                {it.id && " · #" + it.id.slice(0, 8)}
              </small>
              {it.reply && (
                <p>
                  <strong>Administrator reply</strong> · {it.reply}
                </p>
              )}
              {it.status === "Open" && (
                <>
                  <label>
                    Reply to reporter
                    <textarea
                      maxLength={800}
                      value={reply[key] ?? ""}
                      onChange={(e) =>
                        edit({ ...reply, [key]: e.target.value })
                      }
                      placeholder="Explain the decision or how you fixed the issue."
                    />
                  </label>
                  <div className="tools">
                    {["Resolved", "Dismissed"].map((status) => (
                      <button
                        className="chip"
                        key={status}
                        onClick={() => {
                          save(
                            issues.map((v) =>
                              v === it
                                ? { ...v, status, reply: reply[key]?.trim() }
                                : v,
                            ),
                          );
                          log("Moderation decision", it.id ?? key, status);
                          notice("Decision saved.");
                        }}
                      >
                        {status}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </article>
          );
        })}
      </Panel>
    </div>
  );
}
