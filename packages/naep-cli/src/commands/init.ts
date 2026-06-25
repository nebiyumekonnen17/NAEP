import { WorkspaceEngine } from '@naep/core';
import { Command } from 'commander';
import { resolve } from 'node:path';

export function initCommand(): Command {
  return new Command('init')
    .description('Create a NAEP engineering workspace')
    .argument('[path]', 'Workspace path', '.')
    .action(async (workspacePath: string) => {
      const rootPath = resolve(process.cwd(), workspacePath);
      const engine = new WorkspaceEngine();

      console.log('\nNAEP Init');
      console.log(`Workspace: ${rootPath}\n`);

      const result = await engine.createWorkspace({ rootPath });

      if (result.status === 'invalid') {
        console.error('Workspace created with issues:');

        for (const issue of result.issues) {
          console.error(`❌ ${issue.path}: ${issue.message}`);
        }

        process.exitCode = 1;
        return;
      }

      console.log('✅ NAEP workspace created successfully.');
    });
}
