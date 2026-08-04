import fs from "fs-extra";
import { copyTemplate } from "../services/template.service.js";

export const copyTemplateStep = {
  name: "CopyTemplate",
  async run(context) {
    await copyTemplate({
      framework: context.config.framework,
      language: context.config.language,
      destination: context.paths.targetDir,
    });
  },
  async rollback(context) {
    if (context.paths?.targetDir && fs.existsSync(context.paths.targetDir)) {
      await fs.remove(context.paths.targetDir);
    }
  },
};
