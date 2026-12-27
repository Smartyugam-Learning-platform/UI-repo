import { Preparation } from "../../neet/Preparation";
import { config } from "../class.config";

export default function NeetPreparationPage() {
  return <Preparation grade={config.neet!} />;
}
