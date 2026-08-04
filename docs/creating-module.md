# Creating a BackQL Module

Modules in BackQL are plug-and-play add-ons that inject code files, middleware, configuration, and dependencies into backend projects.

## Generate a Module Scaffold

Use the built-in CLI command to generate a new module boilerplate:

```bash
backql create-module payment
```

This creates:
```text
src/modules/payment/
├── module.json
├── README.md
└── files/
    └── payment.service.js
```

## Module Manifest Schema (`module.json`)

```json
{
  "name": "payment",
  "version": "1.0.0",
  "description": "Payment Gateway Module",
  "compatibility": {
    "frameworks": ["express"],
    "languages": ["javascript", "typescript"]
  },
  "dependencies": {
    "stripe": "^14.0.0"
  },
  "devDependencies": {},
  "files": [
    {
      "source": "payment.service.js",
      "target": "src/services/payment.service.js"
    }
  ]
}
```

## Placeholders Support
Module code files support automatic placeholder substitution (e.g. `{{PROJECT_NAME}}`, `{{AUTHOR}}`, `{{DATABASE}}`).
