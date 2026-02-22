import * as vscode from 'vscode';
import * as fs from 'fs';
import * as path from 'path';

export function activate(context: vscode.ExtensionContext) {

    const provider = new CreationOrderProvider();

    vscode.window.registerTreeDataProvider(
        'creationOrderView',
        provider
    );

    vscode.workspace.onDidCreateFiles(() => provider.refresh());
    vscode.workspace.onDidDeleteFiles(() => provider.refresh());
    vscode.workspace.onDidRenameFiles(() => provider.refresh());
}

class CreationOrderProvider implements vscode.TreeDataProvider<FileItem> {

    private _onDidChangeTreeData: vscode.EventEmitter<FileItem | undefined | null | void> = new vscode.EventEmitter();
    readonly onDidChangeTreeData = this._onDidChangeTreeData.event;

    refresh(): void {
        this._onDidChangeTreeData.fire();
    }

    getTreeItem(element: FileItem): vscode.TreeItem {
        return element;
    }

    async getChildren(): Promise<FileItem[]> {

        const workspaceFolders = vscode.workspace.workspaceFolders;
        if (!workspaceFolders) return [];

        const rootPath = workspaceFolders[0].uri.fsPath;

        const entries = fs.readdirSync(rootPath);

        const files = entries
            .map(name => {
                const fullPath = path.join(rootPath, name);
                const stat = fs.statSync(fullPath);
                return { name, fullPath, time: stat.birthtime.getTime() };
            })
            .sort((a, b) => a.time - b.time);

        return files.map(f => new FileItem(f.name, f.fullPath));
    }
}

class FileItem extends vscode.TreeItem {

    constructor(label: string, filePath: string) {
        super(label);
        this.resourceUri = vscode.Uri.file(filePath);
        this.command = {
            command: 'vscode.open',
            title: 'Open File',
            arguments: [vscode.Uri.file(filePath)]
        };
    }
}

export function deactivate() {}