export type WorkspaceFile = { name: string; path: string; language: string; content: string; dirty?: boolean };
export type WorkspaceFiles = Record<string, WorkspaceFile>;
export type NativeFileEntry = { name: string; path: string; is_dir: boolean };
export type TerminalResult = { stdout: string; stderr: string; code: number | null };
