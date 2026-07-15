import * as fs from "fs";
import * as path from "path";
import { FileItem } from "../models/FileItem";

export class FileSystem {

    static readDirectory(directory: string): FileItem[] {

        const items: FileItem[] = [];

        const entries = fs.readdirSync(directory);

        for (const entry of entries) {

            const fullPath = path.join(directory, entry);

            const stat = fs.statSync(fullPath);

            items.push(
                new FileItem(
                    entry,
                    fullPath,
                    stat.isDirectory(),
                    stat.birthtime.getTime()
                )
            );
        }

        items.sort((a, b) => {
            return a.creationTime - b.creationTime;
        });

        return items;
    }

}