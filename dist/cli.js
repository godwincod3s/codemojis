#!/usr/bin/env node
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const formatter_1 = require("./formatter");
const args = process.argv.slice(2);
if (args.length === 0) {
    console.error("Usage: emoji-code-formatter <file>");
    process.exit(1);
}
const filePath = path_1.default.resolve(process.cwd(), args[0]);
try {
    const code = fs_1.default.readFileSync(filePath, "utf8");
    const formatted = (0, formatter_1.formatCodeWithEmojis)(code);
    const comments = formatted.replace(/\/\/\s?(.*)/g, (match, comment) => {
        const emoji = (0, formatter_1.findEmojiForComment)(comment);
        return emoji ? `// ${emoji} ${comment}` : match;
    });
    fs_1.default.writeFileSync(filePath, comments);
    console.log(`Formatted ${filePath} with emojis! 😎`);
}
catch (error) {
    console.error("Error:", error);
    process.exit(1);
}
