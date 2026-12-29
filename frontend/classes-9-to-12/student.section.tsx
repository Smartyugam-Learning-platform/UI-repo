import type { StudentSection } from "../src/section";
import { scholarPages } from "../src/data/catalog";
import { ScholarCatalogue, ScholarContent } from "./shared/Catalogue";
import { ScholarShell } from "./shared/ScholarShell";
import "./shared/academic.css";
import "./shared/scholar.css";

export default {
  world: "scholar",
  titles: scholarPages,
  Frame: ({ page, features, children }) => (
    <ScholarCatalogue>
      <ScholarShell p={page} features={features}>
        <ScholarContent page={page}>{children}</ScholarContent>
      </ScholarShell>
    </ScholarCatalogue>
  ),
} satisfies StudentSection;
