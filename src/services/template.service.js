import path from "path";
import fs from "fs-extra";
import { fileURLToPath } from "url";
import { copyDirectory } from "../utils/file.util.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const TEMPLATE_ROOT = path.resolve(__dirname, "../templates");

export function resolveTemplatePath({ framework = "express", language = "javascript" }) {
  const sourceDir = path.join(TEMPLATE_ROOT, framework, language);

  if (!fs.existsSync(sourceDir)) {
    throw new Error(`Template not found for framework '${framework}' and language '${language}'`);
  }

  return sourceDir;
}

export async function copyTemplate({ framework, language, destination }) {
  const sourceDir = resolveTemplatePath({ framework, language });
  await copyDirectory(sourceDir, destination);
}
