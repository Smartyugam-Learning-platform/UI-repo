import type { ComponentType, ReactNode } from "react";
import type { ClassConfig } from "./curriculum/config";

export type StudentSection = {
  world: ClassConfig["world"];
  titles: Record<string, string>;
  Frame: ComponentType<{
    page: string;
    features: string[];
    children: ReactNode;
  }>;
};
