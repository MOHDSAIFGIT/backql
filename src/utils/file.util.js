import fs from "fs-extra";
import path from "path";

export async function createProjectDirectory(projectName) {
  const targetDir = path.resolve(projectName);
  await fs.ensureDir(targetDir);
  return targetDir;
}

export async function createProjectItem(item, projectName) {
  const targetPath = path.resolve(projectName, item.path);

  if (item.type === "directory") {
    await fs.ensureDir(targetPath);
  } else if (item.type === "file") {
    await fs.ensureDir(path.dirname(targetPath));
    await fs.writeFile(targetPath, item.content ?? "");
  }

  return targetPath;
}

export async function copyDirectory(source, destination) {
  await fs.copy(source, destination, {
    overwrite: true,
    errorOnExist: false,
    recursive: true,
  });
}

export async function readJson(filePath) {
  return fs.readJson(filePath);
}

export async function writeJson(filePath, data) {
  return fs.writeJson(filePath, data, { spaces: 2 });
}

export async function readFile(filePath) {
  return fs.readFile(filePath, "utf-8");
}

export async function writeFile(filePath, content) {
  return fs.writeFile(filePath, content, "utf-8");
}

export async function replacePlaceholdersInDirectory(dirPath, replacements) {
  const entries = await fs.readdir(dirPath, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dirPath, entry.name);

    if (entry.isDirectory()) {
      await replacePlaceholdersInDirectory(fullPath, replacements);
    } else if (entry.isFile()) {
      try {
        let content = await fs.readFile(fullPath, "utf-8");
        let modified = false;

        for (const [key, value] of Object.entries(replacements)) {
          const placeholder = `{{${key}}}`;
          if (content.includes(placeholder)) {
            content = content.replaceAll(placeholder, value);
            modified = true;
          }
        }

        if (modified) {
          await fs.writeFile(fullPath, content, "utf-8");
        }
      } catch (err) {
        // Skip binary or unreadable files
      }
    }
  }
}


