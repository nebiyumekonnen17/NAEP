import { Command } from 'commander';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

type CheckResult = {
  name: string;
  ok: boolean;
  detail: string;
};

function checkPath(name: string, relativePath: string): CheckResult {
  const fullPath = resolve(process.cwd(), relativePath);

  return {
    name,
    ok: existsSync(fullPath),
    detail: fullPath,
  };
}

export function doctorCommand(): Command {
  return new Command('doctor')
    .description('Check the health of the NAEP workspace')
    .action(() => {
      const checks: CheckResult[] = [
        checkPath('Workspace README', '../../README.md'),
        checkPath('Packages folder', '../../packages'),
        checkPath('Projects folder', '../../projects'),
        checkPath('Templates folder', '../../templates'),
        checkPath('Standards folder', '../../standards'),
        checkPath('Governance folder', '../../governance'),
        checkPath('Runtime folder', '../../runtime'),
        checkPath('Kernel folder', '../../kernel'),
        checkPath('Knowledge folder', '../../knowledge'),
        checkPath('Docs folder', '../../docs'),
        checkPath('Playbooks folder', '../../playbooks'),
        checkPath('Tools folder', '../../tools'),
        checkPath('Config folder', '../../config'),
        checkPath('Memory folder', '../../memory'),
      ];

      console.log('\nNAEP Doctor');
      console.log('Version: 1.0.0-alpha.1\n');

      for (const check of checks) {
        const icon = check.ok ? '✅' : '❌';
        console.log(`${icon} ${check.name}`);
        console.log(`   ${check.detail}`);
      }

      const failed = checks.filter((check) => !check.ok);

      console.log('');

      if (failed.length > 0) {
        console.error(`NAEP doctor found ${failed.length} issue(s).`);
        process.exitCode = 1;
        return;
      }

      console.log('NAEP workspace looks healthy.');
    });
}
