# Contributing to BackQL

Thank you for your interest in contributing to BackQL!

## Principles

1. **Open/Closed Principle**: Core engine remains untouched; new features are added via templates, modules, or pipeline steps.
2. **Layered Architecture**: Respect layer boundaries (`core`, `pipeline`, `services`, `modules`, `templates`, `utils`).
3. **Automated Testing**: All contributions must pass `npm test`.

## Local Development Setup

```bash
git clone https://github.com/MOHDSAIFGIT/backql.git
cd backql
npm install
npm test
```

## Running Diagnostics

```bash
node bin/index.js doctor
```
