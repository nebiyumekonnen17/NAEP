import { WorkspaceEngine } from '@naep/core';
import { Command } from 'commander';
import { resolve } from 'node:path';

export function doctorCommand(): Command {
  return new Command('doctor')
    .description('Check the health of the NAEP workspace')
    .argument('[path]', 'Workspace path', '.')
    .action(async (workspacePath: string) => {
      const rootPath = resolve(process.cwd(), workspacePath);
      const engine = new WorkspaceEngine();

      console.log('\nNAEP Doctor');
      console.log('Version: 1.0.0-alpha.2');
      console.log(`Workspace: ${rootPath}\n`);

      const result = await engine.validateWorkspace({ rootPath });

      if (result.status === 'invalid') {
        for (const issue of result.issues) {
          console.log(`❌ ${issue.path}`);
          console.log(`   ${issue.message}`);
        }

        console.log('');
        console.error(`NAEP doctor found ${result.issues.length} issue(s).`);
        process.exitCode = 1;
        return;
      }

      console.log('✅ NAEP workspace looks healthy.');
    });
}
