#!/usr/bin/env node

import { Command } from "commander";
import { createNewProject } from "../src/commands/new.js";
import { addModule } from "../src/commands/add.js";
import { runDoctor } from "../src/commands/doctor.js";
import { createModuleScaffold } from "../src/commands/create-module.js";
import { listPresets } from "../src/commands/presets.js";

const program = new Command();

program
  .name("backql")
  .description("CLI tool & framework to scaffold and compose backend projects")
  .version("0.1.0-alpha.1");

program
  .command("new [projectname]")
  .description("Scaffold a new backend project")
  .action(async (projectname) => {
    await createNewProject(projectname);
  });

program
  .command("add <modulename>")
  .description("Inject a modular add-on into an existing project")
  .action(async (modulename) => {
    await addModule(modulename);
  });

program
  .command("create-module <modulename>")
  .description("Generate a new BackQL module scaffold")
  .action(async (modulename) => {
    await createModuleScaffold(modulename);
  });

program
  .command("presets")
  .description("List available pre-configured project architecture presets")
  .action(async () => {
    await listPresets();
  });

program
  .command("doctor")
  .description("Run BackQL system health diagnostics")
  .action(async () => {
    await runDoctor();
  });

program.parse();
