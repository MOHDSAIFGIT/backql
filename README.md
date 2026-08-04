# 🚀 BackQL

> **Backend Composition Platform & Project Generator**
> *"Everything in BackQL is a template, module, or pipeline step."*

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https.opensource.org/licenses/MIT)

BackQL is a modular CLI tool and framework designed to rapidly scaffold, compose, and evolve Node.js backend projects.

---

## 💡 Features

- 🏗️ **Pipeline Architecture**: Decoupled step pipeline with automatic rollback support.
- 📦 **Modular Plugin System**: Inject modules (`JWT`, `Docker`, `Swagger`) with dynamic dependency resolution into new or existing projects.
- 🔄 **Recursive Placeholder Engine**: Zero hardcoded file substitution across `.json`, `.md`, `.js`, `.env`, and `Dockerfile`.
- 🩺 **Built-in System Diagnostics**: `backql doctor` checks CLI, git, templates, and workspace write permissions.
- 🧩 **Developer Generator**: `backql create-module <name>` scaffolds new modular add-ons for open-source contributors.
- 📑 **Project Manifest Tracking**: Safety identification using `backql.config.json`.

---

## 🛠️ Installation & Usage

```bash
# Scaffold a new project
backql new my-app

# Add a module to an existing BackQL project
cd my-app
backql add jwt

# Create a custom module scaffold
backql create-module payment

# System health diagnostics
backql doctor
```

---

## 📖 Documentation

- [Getting Started](docs/getting-started.md)
- [Architecture Guide](ARCHITECTURE.md)
- [Creating Templates](docs/creating-template.md)
- [Creating Modules](docs/creating-module.md)
- [Contributing Guide](docs/contributing.md)

---

## 📄 License

Distributed under the [MIT License](LICENSE).