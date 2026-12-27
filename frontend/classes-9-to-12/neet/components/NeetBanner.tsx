import { Link } from "react-router-dom";
import { I } from "../../../src/components/ui";
import { useMine } from "../../../src/store/local";
import { SubjectArt } from "../../shared/SubjectArt";
import type { Course } from "../service";

export function NeetBanner({
  course,
  overview = false,
}: {
  course: Course;
  overview?: boolean;
}) {
  const [completed] = useMine<string[]>("neet.completed", []);
  const [active] = useMine("neet.activeExam", null);
  const count = course.lessons.filter((u) => completed.includes(u.id)).length;
  const next = course.lessons.find((u) => !completed.includes(u.id));
  const Heading = overview ? "h1" : "h2";
  return (
    <section className={"neet-banner" + (overview ? " neet-overview" : "")}>
      <SubjectArt subject="NEET" featured />
      <div className="banner-content">
        <div className="study-label">
          <I n="mortarboard" /> Medical entrance
        </div>
        <Heading>{course.track.name}</Heading>
        <p>
          {overview
            ? course.track.description
            : "Physics · Chemistry · Biology"}
        </p>
        <small>
          {count} of {course.lessons.length} topics complete
        </small>
        <Link
          className="btn"
          to={
            !overview
              ? "/scholar/neet"
              : active
                ? "?view=exam"
                : next
                  ? "?view=learn&unit=" + next.id
                  : "?view=revision"
          }
        >
          {!overview
            ? "Open NEET"
            : active
              ? "Resume mock"
              : next
                ? count
                  ? "Continue preparation"
                  : "Start preparation"
                : "Revise concepts"}
          <I n="arrow-right" />
        </Link>
      </div>
    </section>
  );
}
