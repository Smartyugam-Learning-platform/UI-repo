import type { ClassConfig } from "./config";

// Only class folders present in this checkout are selectable.
const configs = import.meta.glob<ClassConfig>("../../*/*/class.config.ts", {
  eager: true,
  import: "config",
});
const rank = (grade: string) =>
  grade === "LKG" ? -1 : grade === "UKG" ? 0 : Number(grade);
export const classes = Object.values(configs).sort(
  (a, b) => rank(a.grade) - rank(b.grade),
);

export function hasWorld(world: ClassConfig["world"]) {
  return classes.some((entry) => entry.world === world);
}

export const range = classes.length
  ? classes[0].displayName + " to " + classes.at(-1)!.displayName
  : "";
export const ridge = Object.values(
  import.meta.glob<string>("../../*/shared/ridge.svg", {
    eager: true,
    import: "default",
    query: "?url",
  }),
)[0];
