# BackQL Architecture Documentation

> **Core Philosophy**: _"Everything in BackQL is a template, module, or pipeline step."_

This document describes the clean layer architecture, pipeline engine, module system, and composer pattern of the **BackQL** CLI tool.

---

## 1. High-Level Flow Diagram

```mermaid
flowchart TD
    User["User / Developer"] --> CLI["Commander CLI (bin/index.js)"]
    CLI --> PromptHandler["Interactive Prompts (src/commands/new.js)"]
    PromptHandler --> ConfigContext["Namespaced Context Object"]
    ConfigContext --> ProjectService["Project Service (src/services/project.service.js)"]
    ProjectService --> PipelineEngine["Pipeline Engine with Rollback (src/core/pipeline.js)"]

    subgraph PipelineSteps ["Pipeline Execution Steps (src/pipeline/)"]
        Step1["1. CopyTemplateStep"]
        Step2["2. InstallModulesStep"]
        Step3["3. ReplacePlaceholdersStep"]
        Step4["4. SyncPackageJsonStep"]
        Step5["5. InstallPackagesStep (Future)"]
        Step6["6. GitInitStep (Future)"]
    end

    PipelineEngine --> Step1
    Step1 --> Step2
    Step2 --> Step3
    Step3 --> Step4
    Step4 --> Step5
    Step5 --> Step6

    Step1 --> TemplateResolver["Template Resolver (src/services/template.service.js)"]
    Step2 --> ModuleService["Module Service (src/services/module.service.js)"]
    Step3 --> PlaceholderEngine["Placeholder Engine (src/utils/file.util.js)"]
```

---

## 2. Directory Structure

```text
src/
├── commands/            # CLI Command handlers & inquirer prompts
├── core/                # Core engines (Pipeline with Rollback, Context)
├── modules/             # Plug-and-play composer modules (JWT, Docker, Swagger)
│   └── jwt/
│       ├── module.json  # Module manifest & dependency metadata
│       └── files/       # Injected code files (middleware, controllers, etc.)
├── pipeline/            # Decoupled Pipeline Steps (copy, install-modules, sync-json, etc.)
├── services/            # Domain services (template service, module service, project service)
├── templates/           # Multi-dimensional template storage (express/javascript, etc.)
└── utils/               # Generic file & system utility functions
```

---

## 3. Namespaced Configuration Context

A clean, non-mutating structure passed across all pipeline steps:

```json
{
  "config": {
    "projectName": "blog-api",
    "framework": "express",
    "language": "javascript",
    "database": "mongodb",
    "packageManager": "npm",
    "author": "Mohd Saif"
  },
  "paths": {
    "targetDir": "c:\\...\\blog-api"
  },
  "runtime": {
    "modules": ["jwt"]
  },
  "state": {
    "dependencies": {
      "jsonwebtoken": "^9.0.2",
      "bcryptjs": "^2.4.3"
    },
    "devDependencies": {},
    "createdFiles": []
  },
  "replacements": {
    "PROJECT_NAME": "blog-api",
    "AUTHOR": "Mohd Saif",
    "FRAMEWORK": "express",
    "LANGUAGE": "javascript",
    "DATABASE": "mongodb"
  }
}
```

---

## 4. Layer Responsibilities

1. **User**: Triggers CLI (`backql new [projectname]`).
2. **Commander (`bin/index.js`)**: Parses CLI flags, options, and routes execution.
3. **Interactive Prompts (`src/commands/new.js`)**: Collects framework, language, database, package manager, and modules using `@inquirer/prompts`.
4. **Namespaced Context**: Holds `config`, `paths`, `runtime`, `state`, and `replacements`.
5. **Pipeline Engine (`src/core/pipeline.js`)**: Runs sequential steps. Reverses and executes `rollback()` on previously finished steps if a failure occurs.
6. **Module Engine (`src/services/module.service.js`)**: Injects self-contained modules (`jwt`, `docker`, `swagger`), collects dependency metadata into `context.state.dependencies`.
7. **Sync Package JSON Step (`src/pipeline/sync-package-json.step.js`)**: Merges aggregated dependencies into `package.json`.
8. **Placeholder Engine (`src/utils/file.util.js`)**: Scans files recursively and replaces tokens (`{{PROJECT_NAME}}`, `{{AUTHOR}}`, etc.).
