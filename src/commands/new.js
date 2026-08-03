// Create a new project and set up the necessary files and directories from utils
import { createProjectDirectory } from "../utils/file.util.js";

export async function createNewProject(projectName) {
  await createProjectDirectory(projectName);
}
