import { Comic } from "../../shared/Comic";
import { config } from "../class.config";

export default function IllustratedLessonPage() {
  return <Comic w={config.world} />;
}
