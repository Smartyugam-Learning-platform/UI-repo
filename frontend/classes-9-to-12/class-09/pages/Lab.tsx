import { Visual } from "../../shared/Learning";
import { config } from "../class.config";

export default function LabPage() {
  return <Visual w={config.world} />;
}
