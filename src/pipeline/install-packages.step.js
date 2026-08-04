import { execSync } from "child_process";

export const installPackagesStep = {
  name: "InstallPackages",
  async run(context) {
    if (!context.runtime.installDependencies) {
      return;
    }

    const packageManager = context.config.packageManager || "npm";
    const installCmd = `${packageManager} install`;

    console.log(`\n⏳ Running '${installCmd}' in ${context.config.projectName}...`);

    try {
      execSync(installCmd, {
        cwd: context.paths.targetDir,
        stdio: "inherit",
      });
      console.log(`✔ Dependencies installed successfully via ${packageManager}!`);
    } catch (error) {
      console.error(`❌ Dependency installation failed: ${error.message}`);
    }
  },
};
