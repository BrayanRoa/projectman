import db from '../db/db.js';
import { spawn } from 'node:child_process';
import { openInEditor } from '../utils/openEditor.js';

export const launchProject = async (name: string) => {
    const project = db.data!.projects.find(p => p.name === name);

    if (!project) {
        console.log(`❌ Proyecto "${name}" no encontrado.`);
        return;
    }

    const editor = await openInEditor(project.path);
    if (editor) {
        console.log(`📂 Abriendo "${project.name}" en ${editor}...`);
    } else {
        console.log(`⚠️ No se encontró un editor (cursor o code) en el PATH.`);
    }

    if (!project.runCommand) {
        console.log(`⚠️ El proyecto "${project.name}" no tiene comando de ejecución.`);
        return;
    }

    console.log(`🚀 Ejecutando: ${project.runCommand}\n`);

    const [cmd, ...args] = project.runCommand.split(' ');
    const subprocess = spawn(cmd, args, {
        cwd: project.path,
        stdio: 'inherit', // ⬅️ muestra logs y permite interacción
        shell: true,      // ⬅️ necesario para comandos encadenados (como npm run dev)
    });

    subprocess.on('close', (code) => {
        console.log(`\n📦 El proceso terminó con código ${code}`);
    });
};
