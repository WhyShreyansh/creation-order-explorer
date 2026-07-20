import * as vscode from "vscode";
import { CreationOrderProvider } from "./provider/CreationOrderProvider";

export function activate(context: vscode.ExtensionContext) {

    const provider = new CreationOrderProvider();

    vscode.window.registerTreeDataProvider(
        "creationOrderView",
        provider
    );

    context.subscriptions.push(

        vscode.workspace.onDidCreateFiles(() => provider.refresh()),
        vscode.workspace.onDidDeleteFiles(() => provider.refresh()),
        vscode.workspace.onDidRenameFiles(() => provider.refresh()),
        vscode.workspace.onDidChangeWorkspaceFolders(() => provider.refresh()),

        vscode.workspace.createFileSystemWatcher("**/*")
            .onDidCreate(() => provider.refresh())
    );
}

export function deactivate() {}