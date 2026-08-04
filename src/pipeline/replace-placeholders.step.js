import { replacePlaceholdersInDirectory } from "../utils/file.util.js";

export const replacePlaceholdersStep = {
  name: "ReplacePlaceholders",
  async run(context) {
    await replacePlaceholdersInDirectory(context.paths.targetDir, context.replacements);
  },
};
