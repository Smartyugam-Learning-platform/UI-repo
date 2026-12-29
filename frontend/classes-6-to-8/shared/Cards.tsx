import { I } from "../../src/components/ui";
import { SubjectArt } from "./Art";
import { useStudio, count, Meter } from "./Studio";
import type { Subject } from "./catalogue";
export function Cards({
  subjects,
  library = false,
}: {
  subjects: Subject[];
  library?: boolean;
}) {
  const { book, browse } = useStudio();
  return (
    <div className="ds-grid">
      {subjects.map((s) => {
        const n = count(s, book.done),
          total = s.lessons.length;
        return (
          <button
            className="ds-card ds-subject"
            data-subject={s.id}
            key={s.id}
            onClick={() => browse(s)}
          >
            <span className="ds-between">
              <span className="ds-art">
                <SubjectArt id={s.id} />
              </span>
              <I n="arrow-up-right" />
            </span>
            <strong>{s.name}</strong>
            <small>
              {total
                ? n +
                  " of " +
                  total +
                  (total === 1 ? " lesson complete" : " lessons complete")
                : "No lessons yet"}
            </small>
            <Meter value={n} total={total} />
            {library && (
              <span className="ds-link">
                Explore subject <I n="arrow-right" />
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
