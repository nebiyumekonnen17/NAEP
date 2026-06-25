import { WorkspaceEngine } from '@naep/core';
import { Command } from 'commander';
import { resolve } from 'node:path';

export function workspaceInfoCommand(): Command {
  return new Command('info')
    .description('Show NAEP workspace information')
    .argument('[path]', 'Workspace path', '.')
    .action(async (workspacePath: string) => {
      const rootPath = resolve(process.cwd(), workspacePath);
      const engine = new WorkspaceEngine();

      const validation = await engine.validateWorkspace({ rootPath });

      if (validation.status === 'invalid') {
        console.error('\nCannot read workspace info because the workspace is invalid.\n');

        for (const issue of validation.issues) {
          console.error(`❌ ${issue.path}: ${issue.message}`);
        }

        process.exitCode = 1;
        return;
      }

      const manifest = await engine.readManifest({ rootPath });

      console.log('\nNAEP Workspace');
      console.log(`Name: ${manifest.workspace.name}`);
      console.log(`Schema Version: ${manifest.schemaVersion}`);
      console.log(`Created With: ${manifest.workspace.createdWith}`);
      console.log(`Path: ${rootPath}`);
    });
}
