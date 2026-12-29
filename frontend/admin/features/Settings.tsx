import { worlds, type World } from "../data/catalog";
import { useLocal, useStore } from "../store/local";
import { Panel, Toggle } from "../components/ui";

export function Settings({ w }: { w: World }) {
  const { values, set, notice, profile } = useStore(),
    [s, S] = useLocal("settings." + profile.id, {
      narration: true,
      weekly: true,
      time: "30 minutes",
      content: "All age-appropriate lessons",
    });
  return (
    <div className="stack">
      <h1>Settings</h1>
      <Panel title="Workspace preferences">
        <p>Preferences are saved in this browser.</p>
        <Toggle
          label="Allow narration preference"
          checked={s.narration}
          change={(narration) => S({ ...s, narration })}
        />
        <Toggle
          label="Weekly report reminder preference"
          checked={s.weekly}
          change={(weekly) => S({ ...s, weekly })}
        />
        <Toggle
          label="Reduce motion"
          checked={!!values.reducedMotion}
          change={(v) => set("reducedMotion", v)}
        />
        <button
          className="btn"
          onClick={() => notice("Preferences saved for " + worlds[w] + ".")}
        >
          Save preferences
        </button>
      </Panel>
    </div>
  );
}
