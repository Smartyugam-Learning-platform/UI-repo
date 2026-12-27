import type { ComponentType } from "react";
import type { ClassConfig } from "../../curriculum/config";
import { routes as lkg } from "../../../lkg-to-5/lkg/routes";
import { routes as ukg } from "../../../lkg-to-5/ukg/routes";
import { routes as class1 } from "../../../lkg-to-5/class-01/routes";
import { routes as class2 } from "../../../lkg-to-5/class-02/routes";
import { routes as class3 } from "../../../lkg-to-5/class-03/routes";
import { routes as class4 } from "../../../lkg-to-5/class-04/routes";
import { routes as class5 } from "../../../lkg-to-5/class-05/routes";
import { routes as class6 } from "../../../classes-6-to-8/class-06/routes";
import { routes as class7 } from "../../../classes-6-to-8/class-07/routes";
import { routes as class8 } from "../../../classes-6-to-8/class-08/routes";
import { routes as class9 } from "../../../classes-9-to-12/class-09/routes";
import { routes as class10 } from "../../../classes-9-to-12/class-10/routes";
import { routes as class11 } from "../../../classes-9-to-12/class-11/routes";
import { routes as class12 } from "../../../classes-9-to-12/class-12/routes";

type ClassRoutes = {
  config: ClassConfig;
  pages: Record<string, ComponentType>;
};
export const studentRoutes: ClassRoutes[] = [
  lkg,
  ukg,
  class1,
  class2,
  class3,
  class4,
  class5,
  class6,
  class7,
  class8,
  class9,
  class10,
  class11,
  class12,
];
