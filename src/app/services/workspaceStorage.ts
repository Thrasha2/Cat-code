import type { WorkspaceFiles } from "../types";

const STORAGE_KEY = "catcode.workspace.v1";

export function loadWorkspace(fallback: WorkspaceFiles): WorkspaceFiles {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return fallback;
    const parsed: unknown = JSON.parse(stored);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return fallback;
    return parsed as WorkspaceFiles;
  } catch {
    return fallback;
  }
}

export function saveWorkspace(files: WorkspaceFiles): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(files));
  } catch {
    // Persistence can fail in restricted webviews; editing should still work.
  }
}
