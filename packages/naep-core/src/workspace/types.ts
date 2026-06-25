export type WorkspaceStatus = 'valid' | 'invalid';

export interface WorkspaceFile {
  path: string;
  required: boolean;
}

export interface WorkspaceValidationIssue {
  path: string;
  message: string;
}

export interface WorkspaceValidationResult {
  status: WorkspaceStatus;
  issues: WorkspaceValidationIssue[];
}

export interface WorkspaceDefinition {
  name: string;
  version: string;
  requiredDirectories: string[];
  requiredFiles: WorkspaceFile[];
}
