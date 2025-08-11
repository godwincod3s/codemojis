import * as vscode from "vscode";
import { formatCodeWithEmojis } from "../formatter";

export function activate(context: vscode.ExtensionContext) {
  let disposable = vscode.commands.registerCommand("codemojis.formatCode", () => {
    const editor = vscode.window.activeTextEditor;
    if (!editor) return;

    const doc = editor.document;
    const fullText = doc.getText();
    const formatted = formatCodeWithEmojis(fullText);

    const fullRange = new vscode.Range(
      doc.positionAt(0),
      doc.positionAt(fullText.length)
    );

    editor.edit(editBuilder => {
      editBuilder.replace(fullRange, formatted);
    });

    vscode.window.showInformationMessage("Code formatted with emojis! ✨");
  });

  context.subscriptions.push(disposable);
}

export function deactivate() {}
