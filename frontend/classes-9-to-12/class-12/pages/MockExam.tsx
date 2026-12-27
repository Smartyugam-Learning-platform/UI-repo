import { Assessment } from "../../shared/Assessment";
import { config } from "../class.config";

export default function MockExamPage() {
  return <Assessment w={config.world} exam />;
}
