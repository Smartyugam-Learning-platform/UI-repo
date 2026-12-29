import { Link } from "react-router-dom";
import { useState } from "react";
import { useStore, useLesson, useMine } from "../../src/store/local";
import { Panel, Empty, Btn } from "../../src/components/ui";

export function Notes() {
  const { profile, values, set } = useStore();
  const { topics, ids, select } = useLesson("scholar");
  const [query, search] = useState("");
  const [saved] = useMine<string[]>("bookmarks", []);
  const notes = ids
    .flatMap((id) =>
      topics[id].chapters.map((title, chapter) => {
        const lesson = topics[id].lessonKeys?.[chapter] ?? id + "-" + chapter;
        const key = profile.id + ".note." + lesson;
        return {
          key,
          title,
          chapter,
          id,
          bookmarked: saved.includes(lesson),
          text: String(values[key] ?? ""),
        };
      }),
    )
    .filter(
      (n) =>
        (n.text || n.bookmarked) &&
        [topics[n.id].name, n.title, n.text]
          .join(" ")
          .toLowerCase()
          .includes(query.toLowerCase()),
    );
  return (
    <section className="stack">
      <label>
        Search notes
        <input
          type="search"
          value={query}
          onChange={(e) => search(e.target.value)}
        />
      </label>
      {notes.map((n) => (
        <Panel
          key={n.key}
          title={
            (n.bookmarked ? "Bookmarked · " : "") +
            topics[n.id].name +
            " · " +
            n.title
          }
        >
          <textarea
            aria-label={n.title}
            value={n.text}
            placeholder="Add a note…"
            onChange={(e) => set(n.key, e.target.value)}
          />
          <Link
            className="text-button"
            to="/scholar/lesson"
            onClick={() => {
              select(n.id, n.chapter);
            }}
          >
            Open lesson
          </Link>
        </Panel>
      ))}
      {!notes.length && (
        <Empty>
          {query
            ? "No matching notes."
            : "Bookmark a lesson or write a note to see it here."}
        </Empty>
      )}
      <Btn secondary to="/scholar/curriculum">
        Browse chapters
      </Btn>
    </section>
  );
}
