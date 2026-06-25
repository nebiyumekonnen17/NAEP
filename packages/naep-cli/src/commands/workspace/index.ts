import { Command } from 'commander';
import { workspaceInfoCommand } from './info.js';

export function workspaceCommand(): Command {
  const command = new Command('workspace')
    .description('Inspect and manage NAEP workspaces');

  command.addCommand(workspaceInfoCommand());

  return command;
}
