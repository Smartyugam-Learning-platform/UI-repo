import type { ComponentType } from "react";
import type { ClassConfig } from "../../curriculum/config";

type ClassRoutes = {
  config: ClassConfig;
  pages: Record<string, ComponentType>;
};
export const studentRoutes = Object.values(
  import.meta.glob<ClassRoutes>("../../../*/*/routes.tsx", {
    eager: true,
    import: "routes",
  }),
);
