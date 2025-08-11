export function formatCodeWithEmojis(code: string): string {
  return code
    .replace(/TODO:/g, "// 📝 TODO:")
    .replace(/FIXME:/g, "// 🚨 FIXME:")
    .replace(/function\s+(\w+)/g, "/* ⚙️ */ function $1")
    .replace(/console\.log/g, "/* 📢 */ console.log");
}


const emojiMap: { [keyword: string]: string } = {
  date: "📅",
  time: "⏰",
  error: "❌",
  success: "✅",
  click: "🖱️",
  button: "🔘",
  log: "📣",
  user: "👤",
  password: "🔑",
  // ...
};

export function findEmojiForComment(comment: string): string | null {
  for (const keyword in emojiMap) {
    if (comment.toLowerCase().includes(keyword)) {
      return emojiMap[keyword];
    }
  }
  return null;
}