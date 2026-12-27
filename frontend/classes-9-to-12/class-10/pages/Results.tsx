import { Results } from "../../shared/Assessment";
import { config } from "../class.config";

export default function ResultsPage() {
  return <Results w={config.world} />;
}
