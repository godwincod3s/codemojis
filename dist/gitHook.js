#!/usr/bin/env node
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const child_process_1 = require("child_process");
const formatter_1 = require("./formatter");
const fs_1 = __importDefault(require("fs"));
try {
    const changedFiles = (0, child_process_1.execSync)("git diff --cached --name-only --diff-filter=ACM").toString().split("\n").filter(Boolean);
    changedFiles.forEach(file => {
        if (file.endsWith(".js") || file.endsWith(".ts")) {
            const code = fs_1.default.readFileSync(file, "utf8");
            const formatted = (0, formatter_1.formatCodeWithEmojis)(code);
            if (code !== formatted) {
                fs_1.default.writeFileSync(file, formatted);
                (0, child_process_1.execSync)(`git add ${file}`);
                console.log(`Formatted and staged ${file} 🛠️`);
            }
        }
    });
}
catch (error) {
    console.error("Git hook error:", error);
    process.exit(1);
}
