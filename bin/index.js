#!/usr/bin/env node

// this is the entry point of the package. It will be used to run the commands from the command line. It will use commander to parse the commands and arguments. It will use the commands from the src/commands directory. It will use the utils from the src/utils directory. It will use the createNewProject function from the src/commands/new.js file to create a new project.
import { Command } from "commander";
import { createNewProject } from "../src/commands/new.js";

const program = new Command();
program.command("new <projectname>").action((projectname) => {
  createNewProject(projectname);
});
program.parse();
