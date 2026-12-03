import { readFile } from 'node:fs/promises';
import path from 'node:path';

export const snapshotHeaders = { 'Cache-Control': 'private, no-store' };

const MAP_DEFINITIONS: Record<
  string,
  { name: string; description: string; createdAt: string; isDefault: boolean; tasksFile: string; layoutFile: string }
> = {
  bmclinic: {
    name: 'BM Clinic — bmclinic.co',
    description: 'Główna mapa myśli projektu strony i platformy kliniki',
    createdAt: '2026-11-23T00:00:00.000Z',
    isDefault: true,
    tasksFile: path.join(process.cwd(), 'taskkill-assets', 'tasks.json'),
    layoutFile: path.join(process.cwd(), 'taskkill-assets', 'layout.json'),
  },
  'scalenie-3016': {
    name: 'Raport Wdrożeniowy & Separacja (:3000 ↔ :3022)',
    description: 'Drzewo projektu połączone z wydzielonymi modułami Studio, 3D, RUTA, TaskKill i Chronos Vault',
    createdAt: '2026-11-26T17:15:00.000Z',
    isDefault: false,
    tasksFile: path.join(process.cwd(), 'taskkill-assets', 'mindmaps', 'scalenie-3016.tasks.json'),
    layoutFile: path.join(process.cwd(), 'taskkill-assets', 'mindmaps', 'scalenie-3016.layout.json'),
  },
};

export function taskkillSnapshotAvailable() {
  return true;
}

export function getTaskkillFilePaths(id: string | null) {
  const key = !id || id === 'bmclinic' ? 'bmclinic' : id;
  return MAP_DEFINITIONS[key] ?? null;
}

export async function getTaskkillSnapshot(id: string | null) {
  const def = getTaskkillFilePaths(id);
  if (!def) return null;
  const [tasksRaw, layoutRaw] = await Promise.all([
    readFile(def.tasksFile, 'utf8'),
    readFile(def.layoutFile, 'utf8'),
  ]);
  return {
    name: def.name,
    description: def.description,
    createdAt: def.createdAt,
    isDefault: def.isDefault,
    tasks: JSON.parse(tasksRaw) as unknown[],
    layout: JSON.parse(layoutRaw) as Record<string, unknown>,
  };
}

export async function listTaskkillSnapshots() {
  const deploymentNotes = await readFile(
    path.join(process.cwd(), 'taskkill-assets', 'mindmaps', 'scalenie-3016.notes.md'),
    'utf8',
  ).catch(() => '');

  const entries = await Promise.all(
    Object.entries(MAP_DEFINITIONS).map(async ([id, def]) => {
      const snap = await getTaskkillSnapshot(id);
      const updatedAt =
        snap && typeof snap.layout.updatedAt === 'number'
          ? new Date(snap.layout.updatedAt).toISOString()
          : def.createdAt;
      return {
        id,
        name: def.name,
        description: def.description,
        isDefault: def.isDefault,
        createdAt: def.createdAt,
        taskCount: snap?.tasks.length ?? 0,
        updatedAt,
        notes: id === 'scalenie-3016' ? deploymentNotes : '',
      };
    }),
  );
  return entries;
}
