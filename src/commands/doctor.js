import { execSync } from "child_process";
import fs from "fs-extra";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export async function runDoctor() {
  console.log("🔍 Running BackQL Health Diagnostics...\n");

  const checks = [
    { name: "Node.js Environment", check: () => `v${process.versions.node}` },
    {
      name: "npm CLI",
      check: () => {
        const version = execSync("npm -v", { encoding: "utf-8" }).trim();
        return `v${version}`;
      },
    },
    {
      name: "Git CLI",
      check: () => {
        const version = execSync("git --version", { encoding: "utf-8" }).trim();
        return version;
      },
    },
    {
      name: "Templates Store",
      check: () => {
        const templatePath = path.resolve(__dirname, "../templates");
        if (!fs.existsSync(templatePath)) throw new Error("Templates directory missing");
        return "Available";
      },
    },
    {
      name: "Modules Store",
      check: () => {
        const modulePath = path.resolve(__dirname, "../modules");
        if (!fs.existsSync(modulePath)) throw new Error("Modules directory missing");
        return "Available";
      },
    },
    {
      name: "Workspace Write Permissions",
      check: () => {
        const testFile = path.join(process.cwd(), ".doctor-permission-check.tmp");
        fs.writeFileSync(testFile, "ok");
        fs.unlinkSync(testFile);
        return "Writable";
      },
    },
  ];

  for (const item of checks) {
    try {
      const result = item.check();
      console.log(`  ✔ ${item.name.padEnd(30)} : ${result}`);
    } catch (err) {
      console.log(`  ❌ ${item.name.padEnd(30)} : Failed (${err.message})`);
    }
  }

  console.log("\n Diagnostics complete!");
}
