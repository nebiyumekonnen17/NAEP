import { mkdir, stat, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { NAEP_WORKSPACE_DEFINITION } from './definition.js';
import type {
  WorkspaceDefinition,
  WorkspaceValidationIssue,
  WorkspaceValidationResult
} from './types.js';

export interface CreateWorkspaceOptions {
  rootPath: string;
  definition?: WorkspaceDefinition;
}

export interface ValidateWorkspaceOptions {
  rootPath: string;
  definition?: WorkspaceDefinition;
}

export class WorkspaceEngine {
  async createWorkspace(options: CreateWorkspaceOptions): Promise<WorkspaceValidationResult> {
    const definition = options.definition ?? NAEP_WORKSPACE_DEFINITION;

    for (const directory of definition.requiredDirectories) {
      await mkdir(join(options.rootPath, directory), { recursive: true });
    }

    await this.ensureReadme(options.rootPath, definition);

    return this.validateWorkspace({
      rootPath: options.rootPath,
      definition
    });
  }

  async validateWorkspace(options: ValidateWorkspaceOptions): Promise<WorkspaceValidationResult> {
    const definition = options.definition ?? NAEP_WORKSPACE_DEFINITION;
    const issues: WorkspaceValidationIssue[] = [];

    for (const directory of definition.requiredDirectories) {
      const directoryPath = join(options.rootPath, directory);

      if (!(await this.exists(directoryPath))) {
        issues.push({
          path: directory,
          message: 'Required workspace directory is missing.'
        });
      }
    }

    for (const file of definition.requiredFiles) {
      if (!file.required) continue;

      const filePath = join(options.rootPath, file.path);

      if (!(await this.exists(filePath))) {
        issues.push({
          path: file.path,
          message: 'Required workspace file is missing.'
        });
      }
    }

    return {
      status: issues.length === 0 ? 'valid' : 'invalid',
      issues
    };
  }

  private async ensureReadme(rootPath: string, definition: WorkspaceDefinition): Promise<void> {
    const readmePath = join(rootPath, 'README.md');

    if (await this.exists(readmePath)) {
      return;
    }

    await writeFile(
      readmePath,
      `# ${definition.name}

This is a NAEP engineering workspace.

Version: ${definition.version}
`,
      'utf8'
    );
  }

  private async exists(path: string): Promise<boolean> {
    try {
      await stat(path);
      return true;
    } catch {
      return false;
    }
  }
}
