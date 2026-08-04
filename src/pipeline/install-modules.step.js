import { ModuleLoader } from "../services/module.service.js";

export const installModulesStep = {
  name: "InstallModules",
  async run(context) {
    if (!context.runtime.modules || context.runtime.modules.length === 0) {
      return;
    }

    for (const moduleName of context.runtime.modules) {
      const manifest = await ModuleLoader.install(moduleName, context.paths.targetDir, {
        framework: context.config.framework,
        language: context.config.language,
      });

      if (manifest.dependencies && context.state.dependencyRegistry) {
        context.state.dependencyRegistry.addManyDependencies(manifest.dependencies);
      }

      if (manifest.devDependencies && context.state.dependencyRegistry) {
        context.state.dependencyRegistry.addManyDevDependencies(manifest.devDependencies);
      }

      context.state.installedModules.push(manifest.name);
    }
  },
};
