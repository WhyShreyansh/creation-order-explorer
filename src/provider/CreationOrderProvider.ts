import * as vscode from "vscode";
import { FileItem } from "../models/FileItem";
import { FileSystem } from "../utils/FileSystem";

export class CreationOrderProvider implements vscode.TreeDataProvider<FileItem> {

    private _onDidChangeTreeData: vscode.EventEmitter<
        FileItem | undefined | null | void
    > = new vscode.EventEmitter();

    readonly onDidChangeTreeData = this._onDidChangeTreeData.event;

    refresh(): void {
        this._onDidChangeTreeData.fire();
    }

    getTreeItem(element: FileItem): vscode.TreeItem {
        return element;
    }

    getChildren(element?: FileItem): Thenable<FileItem[]> {

        if (!vscode.workspace.workspaceFolders) {
            return Promise.resolve([]);
        }

        // Root folder
        if (!element) {

            const root =
                vscode.workspace.workspaceFolders[0].uri.fsPath;

            return Promise.resolve(
                FileSystem.readDirectory(root)
            );

        }

        // If this is a file, it has no children
        if (!element.isDirectory) {
            return Promise.resolve([]);
        }

        // Read only this folder
        return Promise.resolve(
            FileSystem.readDirectory(element.fullPath)
        );
    }

}