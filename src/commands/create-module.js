import path from "path";
import fs from "fs-extra";
import { fileURLToPath } from "url";
import { writeJson, writeFile } from "../utils/file.util.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const MODULE_ROOT = path.resolve(__dirname, "../modules");

export async function createModuleScaffold(moduleName) {
  if (!moduleName || !moduleName.trim()) {
    throw new Error("Module name is required.");
  }

  const moduleDir = path.join(MODULE_ROOT, moduleName);

  if (fs.existsSync(moduleDir)) {
    throw new Error(`Module '${moduleName}' already exists at ${moduleDir}`);
  }

  const filesDir = path.join(moduleDir, "files");
  await fs.ensureDir(filesDir);

  const manifest = {
    name: moduleName,
    version: "1.0.0",
    description: `${moduleName} module for BackQL`,
    compatibility: {
      frameworks: ["express"],
      languages: ["javascript", "typescript"],
    },
    dependencies: {},
    devDependencies: {},
    files: [
      {
        source: `${moduleName}.service.js`,
        target: `src/services/${moduleName}.service.js`,
      },
    ],
  };

  await writeJson(path.join(moduleDir, "module.json"), manifest);

  const sampleFileContent = `// ${moduleName} module service for {{PROJECT_NAME}}\n\nexport function init${moduleName.charAt(0).toUpperCase() + moduleName.slice(1)}() {\n  console.log("${moduleName} initialized");\n}\n`;
  await writeFile(
    path.join(filesDir, `${moduleName}.service.js`),
    sampleFileContent,
  );

  const readmeContent = `# BackQL Module: ${moduleName}\n\nDescription: ${moduleName} module for BackQL.\n`;
  await writeFile(path.join(moduleDir, "README.md"), readmeContent);

  console.log(
    `\n🎉 Module scaffold '${moduleName}' created successfully at: ${moduleDir}`,
  );
}
