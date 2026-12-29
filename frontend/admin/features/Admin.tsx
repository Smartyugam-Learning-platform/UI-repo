import { Issues } from "./Issues";
import { Plans } from "./Plans";
import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Dashboard, Library, UploadActions } from "./admin/Library";
import { classes } from "../curriculum/classes";
import { selection, initialUnits, type Unit } from "./admin/materials";
import { useLocal, useStore } from "../store/local";
import { pages, activeDemos, gradeName, boardNames } from "../data/catalog";
import { useWorkflow } from "../data/workflows";
import { Panel, I, Btn, Empty, Modal, DictSelect } from "../components/ui";
import { Chart } from "../components/Chart";
import { Documents } from "./Documents";
import { Upload } from "./admin/Upload";
import { Settings } from "./Settings";
type Account = { name: string; role: string; active: boolean };
const accounts: Account[] = activeDemos.map((d) => ({
  name: d.name,
  role: d.world === "admin" ? d.world : "student",
  active: true,
}));
export function Admin({ p }: { p: string }) {
  const { docs, audit, log } = useWorkflow(),
    [savedUsers, U] = useLocal("accounts", accounts),
    users = savedUsers.filter(
      (u) => u.role === "student" || u.role === "admin",
    ),
    [params] = useSearchParams(),
    scope = selection(params),
    [units, S] = useLocal<Unit[]>("curriculumUnits", initialUnits),
    [edit, E] = useState<Unit | null>(null),
    [remove, X] = useState<Unit | null>(null),
    [account, A] = useState<Account | null>(null),
    [search, Q] = useState(""),
    [filter, F] = useState("All"),
    { notice } = useStore();
  if (p === "home") return <Dashboard />;
  if (p === "library") return <Library />;
  if (p === "subscription") return <Plans />;
  if (p === "upload") return <Upload />;
  if (
    [
      "repository",
      "extraction",
      "verification",
      "approvals",
      "versions",
    ].includes(p)
  )
    return <Documents p={p} />;
  if (p === "settings") return <Settings w="admin" />;
  const find = (s: string) => s.toLowerCase().includes(search.toLowerCase()),
    searchBox = (
      <label>
        Search
        <input
          value={search}
          onChange={(e) => Q(e.target.value)}
          placeholder="Search records"
        />
      </label>
    );
  return (
    <div className="stack">
      <div className="row spread">
        <div>
          <div className="kicker">ADMINISTRATION CONSOLE</div>
          <h1>{pages.admin[p]}</h1>
        </div>
        {p === "curriculum" && <UploadActions scope={scope} />}
      </div>
      {p === "curriculum" ? (
        <Panel title="Curriculum hierarchy">
          <div className="row spread">
            {searchBox}
            <button
              className="btn"
              onClick={() =>
                E({
                  id: crypto.randomUUID(),
                  ...scope,
                  subject: "Science",
                  chapter: "",
                  objective: "",
                })
              }
            >
              Create chapter
            </button>
          </div>
          {units
            .filter((u) => find(Object.values(u).join(" ")))
            .map((u) => (
              <details className="line-item" key={u.id}>
                <summary>
                  {u.chapter} · {u.subject}
                </summary>
                <p>
                  {u.board} · {gradeName(u.grade)}
                </p>
                <p>{u.objective}</p>
                <div className="tools">
                  <button className="chip" onClick={() => E({ ...u })}>
                    Edit
                  </button>
                  <button className="chip" onClick={() => X(u)}>
                    Delete
                  </button>
                </div>
              </details>
            ))}
        </Panel>
      ) : p === "users" ? (
        <Panel title="Demo accounts">
          <div className="tools">
            {searchBox}
            <DictSelect
              label="Role"
              items={["All", "student", "admin"]}
              value={filter}
              change={F}
            />
          </div>
          {users
            .filter(
              (u) => find(u.name) && (filter === "All" || filter === u.role),
            )
            .map((u) => (
              <button
                key={u.name}
                className="record"
                onClick={() => A({ ...u })}
              >
                <div>
                  <strong>{u.name}</strong>
                  <small>{u.role}</small>
                </div>
                <span className="status">
                  {u.active ? "Active" : "Inactive"}
                </span>
              </button>
            ))}
        </Panel>
      ) : p === "audit" ? (
        <Panel title="Local action history">
          <div className="tools">
            {searchBox}
            <DictSelect
              label="Action"
              items={["All", ...new Set(audit.map((a) => a.action))]}
              value={filter}
              change={F}
            />
          </div>
          {audit
            .filter(
              (a) =>
                find(a.action + " " + a.item + " " + a.actor) &&
                (filter === "All" || filter === a.action),
            )
            .map((a, i) => (
              <div className="record" key={a.time + "-" + i}>
                <div>
                  <strong>
                    {a.action} · {a.item}
                  </strong>
                  <small>
                    {a.actor} · {new Date(a.time).toLocaleString()}
                  </small>
                </div>
                <span className="status">{a.status}</span>
              </div>
            ))}
          {!audit.length && (
            <Empty>Administrative actions will appear here.</Empty>
          )}
        </Panel>
      ) : p === "moderation" ? (
        <Issues />
      ) : (
        <>
          <div className="metric-grid">
            {[
              ["Active accounts", users.filter((u) => u.active).length],
              ["Curriculum documents", docs.length],
              [
                "Pending approvals",
                docs.filter((d) => d.status === "Pending approval").length,
              ],
            ].map(([k, v]) => (
              <div className="metric" key={k}>
                <small>{k}</small>
                <strong>{v}</strong>
              </div>
            ))}
          </div>
          <div className="two-grid">
            <Panel title="Document pipeline">
              <Chart
                title="Documents by workflow stage"
                labels={[
                  "Draft",
                  "Verified",
                  "Pending",
                  "Approved",
                  "Published",
                ]}
                values={[
                  "Draft",
                  "Verified",
                  "Pending approval",
                  "Approved",
                  "Published",
                ].map(
                  (s) =>
                    docs.filter(
                      (d) =>
                        d.status === s ||
                        (s === "Draft" && d.status === "Extracted"),
                    ).length,
                )}
              />
              <Btn secondary to="/admin/approvals">
                Review approvals
              </Btn>
            </Panel>
            <Panel
              title={
                p === "analytics"
                  ? "Account distribution"
                  : "Recent administrative activity"
              }
            >
              {p === "analytics" ? (
                <Chart
                  labels={["Students", "Admins"]}
                  values={["student", "admin"].map(
                    (r) => users.filter((u) => u.role === r).length,
                  )}
                  title="Accounts by role"
                />
              ) : audit.length ? (
                audit.slice(0, 4).map((a, i) => (
                  <p key={i}>
                    {a.action} · {a.item}
                  </p>
                ))
              ) : (
                <Empty>No administrative actions recorded yet.</Empty>
              )}
              <Btn secondary to="/admin/audit">
                Open audit history
              </Btn>
            </Panel>
          </div>
          <div className="tools">
            {p !== "home" && (
              <Btn to="/admin/upload">
                <I n="upload" />
                Select document
              </Btn>
            )}
            <Btn secondary to="/admin/curriculum">
              Manage curriculum
            </Btn>
          </div>
        </>
      )}
      {edit && (
        <Modal title="Curriculum chapter" close={() => E(null)}>
          <form
            className="stack"
            onSubmit={(e) => {
              e.preventDefault();
              if (!edit.chapter.trim() || !edit.objective.trim()) return;
              S([...units.filter((u) => u.id !== edit.id), edit]);
              log("Saved chapter", edit.chapter, "Saved");
              E(null);
            }}
          >
            <DictSelect
              label="Board"
              items={boardNames}
              value={edit.board}
              change={(board) => E({ ...edit, board })}
            />
            <DictSelect
              label="Class"
              items={classes.map((c) => c.displayName)}
              value={gradeName(edit.grade)}
              change={(g) => E({ ...edit, grade: g.replace("Class ", "") })}
            />
            {(["subject", "chapter", "objective"] as const).map((k) => (
              <label key={k}>
                {k[0].toUpperCase() + k.slice(1)}
                <input
                  required
                  value={edit[k]}
                  onChange={(e) => E({ ...edit, [k]: e.target.value })}
                />
              </label>
            ))}
            <button className="btn">Save chapter</button>
          </form>
        </Modal>
      )}
      {remove && (
        <Modal title="Delete chapter?" close={() => X(null)}>
          <p>{remove.chapter}</p>
          <button
            className="btn"
            onClick={() => {
              S(units.filter((u) => u.id !== remove.id));
              log("Deleted chapter", remove.chapter, "Deleted");
              X(null);
            }}
          >
            Confirm delete
          </button>
        </Modal>
      )}
      {account && (
        <Modal title={account.name + "’s account"} close={() => A(null)}>
          <DictSelect
            label="Demo role"
            value={account.role}
            items={["student", "admin"]}
            change={(role) => A({ ...account, role })}
          />
          <label className="switchrow">
            Active account
            <input
              type="checkbox"
              checked={account.active}
              onChange={(e) => A({ ...account, active: e.target.checked })}
            />
          </label>
          <button
            className="btn"
            onClick={() => {
              U(savedUsers.map((u) => (u.name === account.name ? account : u)));
              log(
                "Updated account",
                account.name,
                account.active ? "Active" : "Inactive",
              );
              A(null);
              notice("Account saved.");
            }}
          >
            Save account
          </button>
        </Modal>
      )}
    </div>
  );
}
