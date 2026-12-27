import { Progress } from "../../shared/Study";
import { config } from "../class.config";

export default function DailyGoalsPage() {
  return <Progress w={config.world} page="missions" />;
}
