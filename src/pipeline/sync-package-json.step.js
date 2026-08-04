import path from "path";
import { readJson, writeJson } from "../utils/file.util.js";

export const syncPackageJsonStep = {
  name: "SyncPackageJson",
  async run(context) {
    const packagePath = path.join(context.paths.targetDir, "package.json");
    let packageData = await readJson(packagePath);

    const extraDeps = context.state.dependencyRegistry
      ? context.state.dependencyRegistry.getDependencies()
      : {};
    const extraDevDeps = context.state.dependencyRegistry
      ? context.state.dependencyRegistry.getDevDependencies()
      : {};

    packageData.dependencies = {
      ...(packageData.dependencies || {}),
      ...extraDeps,
    };

    if (Object.keys(extraDevDeps).length > 0) {
      packageData.devDependencies = {
        ...(packageData.devDependencies || {}),
        ...extraDevDeps,
      };
    }

    await writeJson(packagePath, packageData);
  },
};
