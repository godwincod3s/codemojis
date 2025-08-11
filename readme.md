emoji-code-formatter/
│
├── package.json
├── tsconfig.json
├── README.md
├── .gitignore
├── src/
│   ├── cli.ts               # CLI entry point
│   ├── formatter.ts         # Core emoji formatting logic
│   ├── gitHook.ts           # Git pre-commit hook script
│   ├── extension/           # VS Code extension source
│   │   ├── extension.ts     # VS Code extension activation
│   │   ├── package.json     # Extension-specific package.json
│   │   └── ...
│
├── scripts/
│   ├── publish-npm.sh       # Publish script for NPM
│   ├── build-vsix.sh        # Build VSIX for VS Code marketplace
│
├── .husky/                  # Husky git hooks ()
│
└── .vscode/                 # VS Code workspace config ()
