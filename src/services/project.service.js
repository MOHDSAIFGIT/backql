import path from "path";
import { Pipeline } from "../core/pipeline.js";
import { DependencyRegistry } from "../core/dependency-registry.js";
import { copyTemplateStep } from "../pipeline/copy-template.step.js";
import { installModulesStep } from "../pipeline/install-modules.step.js";
import { replacePlaceholdersStep } from "../pipeline/replace-placeholders.step.js";
import { syncPackageJsonStep } from "../pipeline/sync-package-json.step.js";
import { createConfigStep } from "../pipeline/create-config.step.js";
import { installPackagesStep } from "../pipeline/install-packages.step.js";

export async function createProject(projectName, options = {}) {
  const targetDir = path.resolve(projectName);

  const selectedModules = [...(options.modules || [])];
  if (options.database === "mongodb" && !selectedModules.includes("mongodb")) {
    selectedModules.push("mongodb");
  } else if ((options.database === "postgresql" || options.database === "postgres") && !selectedModules.includes("postgres")) {
    selectedModules.push("postgres");
  }

  const context = {
    config: {
      projectName,
      framework: options.framework || "express",
      language: options.language || "javascript",
      database: options.database || "mongodb",
      packageManager: options.packageManager || "npm",
      author: options.author || "Mohd Saif",
    },
    paths: {
      targetDir,
    },
    runtime: {
      modules: selectedModules,
      installDependencies: options.installDependencies ?? false,
    },
    state: {
      dependencyRegistry: new DependencyRegistry(),
      createdFiles: [],
      installedModules: [],
    },
    replacements: {
      PROJECT_NAME: projectName,
      AUTHOR: options.author || "Mohd Saif",
      FRAMEWORK: options.framework || "express",
      LANGUAGE: options.language || "javascript",
      DATABASE: options.database || "mongodb",
    },
  };

  const pipeline = new Pipeline();

  pipeline
    .use(copyTemplateStep)
    .use(installModulesStep)
    .use(replacePlaceholdersStep)
    .use(syncPackageJsonStep)
    .use(createConfigStep)
    .use(installPackagesStep);

  await pipeline.execute(context);

  console.log(`
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🚀 BackQL

✔ Template copied
✔ Placeholders replaced
✔ Configuration generated
✔ Dependencies synced

Project '${projectName}' created successfully!

Next steps:
  cd ${projectName}
${options.installDependencies ? "" : `  ${context.config.packageManager || "npm"} install\n`}  ${context.config.packageManager || "npm"} run dev

Documentation:
  https://github.com/MOHDSAIFGIT/backql

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
`);
}
