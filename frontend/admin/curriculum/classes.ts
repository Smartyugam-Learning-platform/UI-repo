import { type Grade, worldForGrade } from "../../src/curriculum/config";
import { gradeName } from "../data/catalog";

const grades: Grade[] = [
  "LKG",
  "UKG",
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "10",
  "11",
  "12",
];
export const classes = grades.map((grade) => ({
  grade,
  world: worldForGrade(grade),
  displayName: gradeName(grade),
}));
