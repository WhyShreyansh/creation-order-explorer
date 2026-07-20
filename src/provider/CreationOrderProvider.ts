import * as vscode from "vscode";
import { FileItem } from "../models/FileItem";
import { FileSystem } from "../utils/FileSystem";

export class CreationOrderProvider implements vscode.TreeDataProvider<FileItem> {

    private readonly _onDidChangeTreeData =
        new vscode.EventEmitter<FileItem | undefined | void>();

    readonly onDidChangeTreeData =
        this._onDidChangeTreeData.event;

    refresh(): void {
        this._onDidChangeTreeData.fire();
    }

    getTreeItem(element: FileItem): vscode.TreeItem {
        return element;
    }

    getChildren(element?: FileItem): Thenable<FileItem[]> {

        const folders = vscode.workspace.workspaceFolders;

        if (!folders) {
            return Promise.resolve([]);
        }

        if (!element) {
            return Promise.resolve(
                FileSystem.readDirectory(folders[0].uri.fsPath)
            );
        }

        if (!element.isDirectory) {
            return Promise.resolve([]);
        }

        return Promise.resolve(
            FileSystem.readDirectory(element.fullPath)
        );
    }
}