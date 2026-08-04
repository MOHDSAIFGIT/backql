import assert from "assert";
import path from "path";
import fs from "fs-extra";
import { createProject } from "../src/services/project.service.js";
import { addModule } from "../src/commands/add.js";
import { readJson } from "../src/utils/file.util.js";

async function runTests() {
  console.log("🧪 Running BackQL Snapshot & Pipeline Tests...\n");

  const testProjectName = "test-snapshot-app";
  const targetDir = path.resolve(testProjectName);

  try {
    if (fs.existsSync(targetDir)) {
      await fs.remove(targetDir);
    }

    // 1. Run scaffold with JWT module
    await createProject(testProjectName, {
      framework: "express",
      language: "javascript",
      modules: ["jwt"],
    });

    assert.strictEqual(fs.existsSync(targetDir), true, "Target directory should exist");

    // 2. Verify package.json updated with dependencies
    const packagePath = path.join(targetDir, "package.json");
    const packageData = await readJson(packagePath);
    assert.strictEqual(packageData.name, testProjectName, "package.json name should match project name");
    assert.strictEqual(!!packageData.dependencies["jsonwebtoken"], true, "jsonwebtoken should be in dependencies");
    assert.strictEqual(!!packageData.dependencies["bcryptjs"], true, "bcryptjs should be in dependencies");

    // 3. Verify README.md placeholder replaced
    const readmeContent = await fs.readFile(path.join(targetDir, "README.md"), "utf-8");
    assert.strictEqual(readmeContent.includes("{{PROJECT_NAME}}"), false, "README should not have unreplaced {{PROJECT_NAME}}");
    assert.strictEqual(readmeContent.includes(testProjectName), true, "README should contain project name");

    // 4. Verify injected module file exists and placeholders replaced
    const middlewarePath = path.join(targetDir, "src/middleware/auth.middleware.js");
    assert.strictEqual(fs.existsSync(middlewarePath), true, "auth.middleware.js should exist");
    const middlewareContent = await fs.readFile(middlewarePath, "utf-8");
    assert.strictEqual(middlewareContent.includes(testProjectName), true, "auth.middleware.js should contain replaced project name");

    console.log("  ✔ Template Scaffolding Test: PASSED");
    console.log("  ✔ Module Injection Test: PASSED");
    console.log("  ✔ Placeholder Replacement Test: PASSED");
    console.log("  ✔ Dependency Registry Merging Test: PASSED");

    // 5. Test backql add module in an existing project directory
    const origCwd = process.cwd();
    try {
      process.chdir(targetDir);
      await addModule("jwt");
      const updatedPackage = await readJson(path.join(targetDir, "package.json"));
      assert.strictEqual(!!updatedPackage.dependencies["jsonwebtoken"], true, "jsonwebtoken should remain in dependencies");
      console.log("  ✔ 'backql add jwt' Command Test: PASSED");
    } finally {
      process.chdir(origCwd);
    }

    console.log("\n✅ All BackQL Core Tests Passed Successfully!");
  } finally {
    if (fs.existsSync(targetDir)) {
      await fs.remove(targetDir);
    }
  }
}

runTests().catch((err) => {
  console.error("\n❌ Test Suite Failed:", err);
  process.exit(1);
});
