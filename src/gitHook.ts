#!/usr/bin/env node

import { execSync } from "child_process";
import { formatCodeWithEmojis } from "./formatter";
import fs from "fs";

try {
  const changedFiles = execSync("git diff --cached --name-only --diff-filter=ACM").toString().split("\n").filter(Boolean);

  changedFiles.forEach(file => {
    if (file.endsWith(".js") || file.endsWith(".ts")) {
      const code = fs.readFileSync(file, "utf8");
      const formatted = formatCodeWithEmojis(code);
      if (code !== formatted) {
        fs.writeFileSync(file, formatted);
        execSync(`git add ${file}`);
        console.log(`Formatted and staged ${file} 🛠️`);
      }
    }
  });
} catch (error) {
  console.error("Git hook error:", error);
  process.exit(1);
}
