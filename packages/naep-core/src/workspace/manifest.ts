export interface WorkspaceManifest {
  schemaVersion: string;
  workspace: {
    name: string;
    createdWith: string;
  };
}

export const DEFAULT_WORKSPACE_MANIFEST: WorkspaceManifest = {
  schemaVersion: '1',
  workspace: {
    name: 'NAEP Workspace',
    createdWith: '1.0.0-alpha.2'
  }
};
