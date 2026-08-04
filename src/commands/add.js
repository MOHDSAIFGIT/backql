import path from "path";
import fs from "fs-extra";
import { ModuleLoader } from "../services/module.service.js";
import { DependencyRegistry } from "../core/dependency-registry.js";
import { readJson, writeJson, replacePlaceholdersInDirectory } from "../utils/file.util.js";

export async function addModule(moduleName) {
  const targetDir = process.cwd();
  const configPath = path.join(targetDir, "backql.config.json");
  const packagePath = path.join(targetDir, "package.json");

  if (!fs.existsSync(configPath)) {
    throw new Error(
      "No 'backql.config.json' found in current directory. Please run 'backql add' inside a valid BackQL project root."
    );
  }

  const backqlConfig = await readJson(configPath);
  const packageData = await readJson(packagePath);
  const projectName = backqlConfig.name || packageData.name || "backql-app";

  console.log(`📦 Injecting module '${moduleName}' into BackQL project '${projectName}'...`);

  const manifest = await ModuleLoader.install(moduleName, targetDir);

  // Replace placeholders in installed module files
  await replacePlaceholdersInDirectory(targetDir, {
    PROJECT_NAME: projectName,
    AUTHOR: packageData.author || "Mohd Saif",
  });

  // Update dependencies using DependencyRegistry
  const registry = new DependencyRegistry();
  if (manifest.dependencies) registry.addManyDependencies(manifest.dependencies);
  if (manifest.devDependencies) registry.addManyDevDependencies(manifest.devDependencies);

  packageData.dependencies = {
    ...(packageData.dependencies || {}),
    ...registry.getDependencies(),
  };

  if (Object.keys(registry.getDevDependencies()).length > 0) {
    packageData.devDependencies = {
      ...(packageData.devDependencies || {}),
      ...registry.getDevDependencies(),
    };
  }

  await writeJson(packagePath, packageData);

  // Record added module in backql.config.json
  if (!backqlConfig.modules.includes(moduleName)) {
    backqlConfig.modules.push(moduleName);
    await writeJson(configPath, backqlConfig);
  }

  console.log(`\n🎉 Module '${moduleName}' added successfully to '${projectName}'!`);
}
