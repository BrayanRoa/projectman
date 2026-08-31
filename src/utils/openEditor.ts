import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

const EDITORS = ['cursor', 'code'] as const;

async function commandExists(cmd: string): Promise<boolean> {
    try {
        await execAsync(`command -v ${cmd}`);
        return true;
    } catch {
        return false;
    }
}

export async function openInEditor(path: string): Promise<string | null> {
    for (const editor of EDITORS) {
        if (await commandExists(editor)) {
            exec(`${editor} "${path}"`);
            return editor;
        }
    }

    if (process.platform === 'darwin') {
        exec(`open -a Cursor "${path}"`);
        return 'Cursor';
    }

    return null;
}
