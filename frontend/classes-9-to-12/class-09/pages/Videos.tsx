import { Visual } from "../../shared/Learning";
import { config } from "../class.config";

export default function VideosPage() {
  return <Visual w={config.world} video />;
}
