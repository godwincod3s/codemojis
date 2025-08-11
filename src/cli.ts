#!/usr/bin/env node

import fs from "fs";
import path from "path";
import { formatCodeWithEmojis, findEmojiForComment } from "./formatter";

const args = process.argv.slice(2);

if (args.length === 0) {
  console.error("Usage: emoji-code-formatter <file>");
  process.exit(1);
}

const filePath = path.resolve(process.cwd(), args[0]);

try {
  const code = fs.readFileSync(filePath, "utf8");
  const formatted = formatCodeWithEmojis(code);
  const comments = formatted.replace(/\/\/\s?(.*)/g, (match, comment) => {
        const emoji = findEmojiForComment(comment);
        return emoji ? `// ${emoji} ${comment}` : match;
    });

  fs.writeFileSync(filePath, comments);
  console.log(`Formatted ${filePath} with emojis! 😎`);
} catch (error) {
  console.error("Error:", error);
  process.exit(1);
}
