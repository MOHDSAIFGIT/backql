import { input, select, checkbox, confirm } from "@inquirer/prompts";
import { createProject } from "../services/project.service.js";

export async function createNewProject(projectName) {
  let name = projectName;

  if (!name) {
    name = await input({
      message: "What is your project name?",
      default: "my-backql-app",
      validate: (val) => (val && val.trim() ? true : "Project name cannot be empty"),
    });
  }

  const framework = await select({
    message: "Select Framework:",
    choices: [
      { name: "Express.js", value: "express" },
      { name: "Fastify (Coming Soon)", value: "fastify", disabled: true },
      { name: "Hono (Coming Soon)", value: "hono", disabled: true },
    ],
  });

  const language = await select({
    message: "Select Language:",
    choices: [
      { name: "JavaScript", value: "javascript" },
      { name: "TypeScript (Coming Soon)", value: "typescript", disabled: true },
    ],
  });

  const database = await select({
    message: "Select Database:",
    choices: [
      { name: "MongoDB", value: "mongodb" },
      { name: "PostgreSQL", value: "postgresql" },
      { name: "None", value: "none" },
    ],
  });

  const modules = await checkbox({
    message: "Select Modules to Inject:",
    choices: [
      { name: "JWT Authentication", value: "jwt" },
      { name: "Swagger API Docs (Coming Soon)", value: "swagger", disabled: true },
      { name: "Docker Configuration (Coming Soon)", value: "docker", disabled: true },
    ],
  });

  const packageManager = await select({
    message: "Select Package Manager:",
    choices: [
      { name: "npm", value: "npm" },
      { name: "pnpm", value: "pnpm" },
      { name: "yarn", value: "yarn" },
    ],
  });

  const installDependencies = await confirm({
    message: "Install dependencies now?",
    default: true,
  });

  await createProject(name, {
    framework,
    language,
    database,
    modules,
    packageManager,
    installDependencies,
  });
}
