# Creating a BackQL Template

Templates define base project scaffolding for combinations of frameworks and languages.

## Template Folder Structure

Templates are stored under `src/templates/<framework>/<language>/`:

```text
src/templates/
└── express/
    └── javascript/
        ├── package.json
        ├── README.md
        ├── .gitignore
        └── src/
            ├── app.js
            └── server.js
```

## Template Tokens

Placeholders in template files are automatically substituted during pipeline execution:
- `{{PROJECT_NAME}}`: Name of project
- `{{AUTHOR}}`: Author name
- `{{FRAMEWORK}}`: Selected framework
- `{{LANGUAGE}}`: Selected language
- `{{DATABASE}}`: Selected database
