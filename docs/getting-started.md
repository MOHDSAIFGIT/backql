# Getting Started with BackQL

BackQL is a CLI tool and composition framework to rapidly scaffold, compose, and manage backend projects.

## Installation

```bash
npm install -g backql
```

## Quick Start

### 1. Scaffold a new backend project

```bash
backql new my-api
```

Follow the interactive prompts to choose your:
- Framework (`Express.js`)
- Language (`JavaScript`, `TypeScript`)
- Database (`MongoDB`, `PostgreSQL`)
- Add-on Modules (`JWT Authentication`, `Docker`, `Swagger`)
- Package Manager (`npm`, `pnpm`, `yarn`)

### 2. Inject modular add-ons into existing projects

Navigate to your BackQL project directory:

```bash
cd my-api
backql add jwt
```

### 3. Run System Diagnostics

Verify environment setup and permissions:

```bash
backql doctor
```
