import { homedir } from "node:os";
import { join } from "node:path";

export default function configureTokenEconomizer() {
  process.env.TOKENECONOMIZER_HOME ??= join(homedir(), ".omp", "tokeneconomizer");
  process.env.TE_MICROSKILLS ??= "envfacts";
  process.env.TE_LOOPGUARD ??= "off";
  process.env.TE_TOOLPRUNE ??= "off";
}
