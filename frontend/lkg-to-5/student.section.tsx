import type { StudentSection } from "../src/section";
import { Shell } from "../src/components/Shell";
import { pages } from "../src/data/catalog";

export default {
  world: "explorers",
  titles: pages.explorers,
  Frame: ({ page, children }) => (
    <Shell w="explorers" p={page}>
      {children}
    </Shell>
  ),
} satisfies StudentSection;
