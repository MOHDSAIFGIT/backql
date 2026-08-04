import path from "path";
import { writeJson } from "../utils/file.util.js";

export const createConfigStep = {
  name: "CreateConfig",
  async run(context) {
    const configPath = path.join(context.paths.targetDir, "backql.config.json");

    const backqlConfig = {
      name: context.config.projectName,
      framework: context.config.framework,
      language: context.config.language,
      database: context.config.database,
      packageManager: context.config.packageManager,
      modules: context.runtime.modules || [],
      createdAt: new Date().toISOString(),
    };

    await writeJson(configPath, backqlConfig);
  },
};
