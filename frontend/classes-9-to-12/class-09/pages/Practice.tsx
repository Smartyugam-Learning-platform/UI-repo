import { Assessment } from "../../shared/Assessment";
import { config } from "../class.config";

export default function PracticePage() {
  return <Assessment w={config.world} />;
}
