import db from '../db/db.js';
import { openInEditor } from '../utils/openEditor.js';

export const openProject = async (name: string) => {
    const project = db.data!.projects.find(p => p.name === name);

    if (!project) {
        console.log(`❌ Proyecto "${name}" no encontrado.`);
        return;
    }

    const editor = await openInEditor(project.path);
    if (editor) {
        console.log(`📂 Abriendo ${project.name} en ${editor}...`);
    } else {
        console.log(`⚠️ No se encontró un editor (cursor o code) en el PATH.`);
    }
};
