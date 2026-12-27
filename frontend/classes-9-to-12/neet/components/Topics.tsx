import { Link } from "react-router-dom";
import { DictSelect } from "../../../src/components/ui";
import type { Unit } from "../data/units";
import { useSearchParams } from "react-router-dom";

export function TopicPicker({
  lessons,
  unit,
}: {
  lessons: Unit[];
  unit: Unit;
}) {
  const [params, setParams] = useSearchParams();
  const name = (u: Unit) => u.subject + " · " + u.grade + " · " + u.title;
  return (
    <DictSelect
      label="Study topic"
      items={lessons.map(name)}
      value={name(unit)}
      change={(value) => {
        const selected = lessons.find((u) => name(u) === value);
        if (selected)
          setParams({ view: params.get("view") ?? "learn", unit: selected.id });
      }}
    />
  );
}

export function TopicLinks({ unit }: { unit: Unit }) {
  return (
    <div className="tools">
      <Link className="btn" to={"?view=practice&unit=" + unit.id}>
        Practise MCQs
      </Link>
      <Link className="chip" to={"?view=doubt&unit=" + unit.id}>
        Ask a doubt
      </Link>
      <Link className="chip" to={"?view=revision&unit=" + unit.id}>
        Review concept
      </Link>
    </div>
  );
}
