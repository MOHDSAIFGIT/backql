// create a new project directory
import fs from "fs-extra";

export async function createProjectDirectory(projectName) {
  try {
    await fs.ensureDir(projectName);
    console.log(`Project directory '${projectName}' created successfully.`);
  } catch (error) {
    console.error(`Error creating project directory: ${error.message}`);
  }
}
