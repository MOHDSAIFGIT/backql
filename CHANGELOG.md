# Changelog

All notable changes to **BackQL** will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0-alpha.1] - 2026-08-04

### Added
- 🚀 **Interactive CLI Scaffolder**: `backql new [projectname]` powered by `@inquirer/prompts`.
- 🏗️ **Pipeline Architecture Engine**: Chainable step execution with automatic rollback on failure.
- 📦 **Modular Add-on Composer**: Injectable modules (`jwt`, `mongodb`, `postgres`) with dynamic dependency resolution.
- 🧱 **Marker Code Injection**: Safe code insertion at markers (`// @backql:imports`, `// @backql:startup`) with idempotency guards.
- 🩺 **System Diagnostics**: `backql doctor` environment health checks.
- 📋 **Architecture Presets**: `backql presets` command listing pre-configured templates.
- 🧩 **Module Generator**: `backql create-module <name>` for open-source contributors.
- 🧪 **Automated Test Runner**: `tests/scaffold.test.js` validating end-to-end scaffolding assertions.
- 📑 **Project Manifest Tracking**: Safety identification using `backql.config.json`.
