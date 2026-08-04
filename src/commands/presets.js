import path from "path";
import { fileURLToPath } from "url";
import { readJson } from "../utils/file.util.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PRESETS_PATH = path.resolve(__dirname, "../presets/presets.json");

export async function listPresets() {
  console.log("📋 Available BackQL Architecture Presets:\n");

  const presets = await readJson(PRESETS_PATH);

  for (const [key, preset] of Object.entries(presets)) {
    console.log(`  🔹 ${key.padEnd(15)} : ${preset.name}`);
    console.log(`      Framework   : ${preset.framework} (${preset.language})`);
    console.log(`      Database    : ${preset.database}`);
    console.log(`      Modules     : ${preset.modules.length > 0 ? preset.modules.join(", ") : "None"}\n`);
  }
}
