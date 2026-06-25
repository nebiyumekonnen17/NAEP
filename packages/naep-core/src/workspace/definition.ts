import type { WorkspaceDefinition } from './types.js';

export const NAEP_WORKSPACE_DEFINITION: WorkspaceDefinition = {
  name: 'NAEP Engineering Workspace',
  version: '1.0.0-alpha.2',
  requiredDirectories: [
    'docs',
    'governance',
    'kernel',
    'knowledge',
    'runtime',
    'standards',
    'templates',
    'playbooks',
    'tools',
    'config',
    'examples',
    'memory'
  ],
  requiredFiles: [
    {
      path: 'README.md',
      required: true
    },
    {
      path: 'naep.json',
      required: true
    }
  ]
};
