import path from "path";
import fs from "fs-extra";
import { fileURLToPath } from "url";
import { readJson } from "../utils/file.util.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const MODULE_ROOT = path.resolve(__dirname, "../modules");

export class ModuleLoader {
  static async loadManifest(moduleName) {
    const configPath = path.join(MODULE_ROOT, moduleName, "module.json");
    if (!fs.existsSync(configPath)) {
      throw new Error(`Module '${moduleName}' not found.`);
    }
    const manifest = await readJson(configPath);
    this.validateManifest(manifest);
    return manifest;
  }

  static validateManifest(manifest) {
    if (!manifest.name || !manifest.version) {
      throw new Error(`Invalid module manifest: missing name or version.`);
    }
  }

  static async install(moduleName, targetDir, options = {}) {
    const manifest = await this.loadManifest(moduleName);

    // Validate framework compatibility if specified
    if (options.framework && manifest.compatibility?.frameworks) {
      if (!manifest.compatibility.frameworks.includes(options.framework)) {
        throw new Error(
          `Module '${moduleName}' is not compatible with framework '${options.framework}'.`,
        );
      }
    }

    const moduleDir = path.join(MODULE_ROOT, moduleName);

    if (manifest.files && Array.isArray(manifest.files)) {
      for (const fileDef of manifest.files) {
        const sourcePath = path.join(moduleDir, "files", fileDef.source);
        const destPath = path.join(targetDir, fileDef.target);

        await fs.ensureDir(path.dirname(destPath));
        await fs.copy(sourcePath, destPath, { overwrite: true });
      }
    }

    if (manifest.injections && Array.isArray(manifest.injections)) {
      for (const injection of manifest.injections) {
        const filePath = path.join(targetDir, injection.file);
        if (fs.existsSync(filePath)) {
          let content = await fs.readFile(filePath, "utf-8");

          // Idempotency check: Skip if code or injection ID is already present
          const injectionIdTag = injection.id
            ? `/* @backql-id:${injection.id} */`
            : null;
          if (
            content.includes(injection.code) ||
            (injectionIdTag && content.includes(injectionIdTag))
          ) {
            continue;
          }

          if (content.includes(injection.marker)) {
            const codeToInject = injectionIdTag
              ? `${injectionIdTag}\n${injection.code}`
              : injection.code;

            content = content.replace(
              injection.marker,
              `${codeToInject}\n${injection.marker}`,
            );
            await fs.writeFile(filePath, content, "utf-8");
          }
        }
      }
    }

    return manifest;
  }
}
