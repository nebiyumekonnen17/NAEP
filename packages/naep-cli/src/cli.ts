import { Command } from 'commander';
import { doctorCommand } from './commands/doctor.js';
import { initCommand } from './commands/init.js';
import { workspaceCommand } from './commands/workspace/index.js';

export function createCli(): Command {
  const program = new Command();

  program
    .name('naep')
    .description('Nebiyu AI Engineering Platform CLI')
    .version('1.0.0-alpha.2');

  program.addCommand(initCommand());
  program.addCommand(doctorCommand());
  program.addCommand(workspaceCommand());

  return program;
}
