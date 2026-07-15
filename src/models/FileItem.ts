import * as vscode from "vscode";

export class FileItem extends vscode.TreeItem {

    constructor(
        public readonly label: string,
        public readonly fullPath: string,
        public readonly isDirectory: boolean,
        public readonly creationTime: number
    ) {

        super(
            label,
            isDirectory
                ? vscode.TreeItemCollapsibleState.Collapsed
                : vscode.TreeItemCollapsibleState.None
        );

        this.resourceUri = vscode.Uri.file(fullPath);

        if (!isDirectory) {
            this.command = {
                command: "vscode.open",
                title: "Open File",
                arguments: [vscode.Uri.file(fullPath)]
            };
        }

        this.contextValue = isDirectory ? "folder" : "file";
    }
}