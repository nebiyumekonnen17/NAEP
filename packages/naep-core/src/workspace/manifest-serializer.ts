import type { WorkspaceManifest } from './manifest.js';

export function serializeManifest(manifest: WorkspaceManifest): string {
  return `${JSON.stringify(manifest, null, 2)}\n`;
}

export function parseManifest(content: string): WorkspaceManifest {
  const parsed = JSON.parse(content) as WorkspaceManifest;

  if (parsed.schemaVersion !== '1') {
    throw new Error(`Unsupported NAEP workspace schema version: ${parsed.schemaVersion}`);
  }

  if (!parsed.workspace?.name) {
    throw new Error('Workspace manifest is missing workspace.name.');
  }

  if (!parsed.workspace?.createdWith) {
    throw new Error('Workspace manifest is missing workspace.createdWith.');
  }

  return parsed;
}
