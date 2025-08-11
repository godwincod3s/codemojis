"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.findEmojiForComment = exports.formatCodeWithEmojis = void 0;
function formatCodeWithEmojis(code) {
    // Simple example: replace TODO comments with emoji
    return code
        .replace(/TODO:/g, "// 📝 TODO:")
        .replace(/FIXME:/g, "// 🚨 FIXME:")
        .replace(/function\s+(\w+)/g, "/* ⚙️ */ function $1")
        .replace(/console\.log/g, "/* 📢 */ console.log");
    // Extend with more rules/languages here!
}
exports.formatCodeWithEmojis = formatCodeWithEmojis;
const emojiMap = {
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
function findEmojiForComment(comment) {
    for (const keyword in emojiMap) {
        if (comment.toLowerCase().includes(keyword)) {
            return emojiMap[keyword];
        }
    }
    return null;
}
exports.findEmojiForComment = findEmojiForComment;
