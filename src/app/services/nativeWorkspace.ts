import { invoke } from "@tauri-apps/api/core";
import type { NativeFileEntry, TerminalResult } from "../types";
export const nativeWorkspace = {
  list: (path: string) => invoke<NativeFileEntry[]>("list_directory", { path }),
  read: (path: string) => invoke<string>("read_text_file", { path }),
  write: (path: string, content: string) => invoke<void>("write_text_file", { path, content }),
  createFile: (path: string) => invoke<void>("create_file", { path }),
  createDirectory: (path: string) => invoke<void>("create_directory", { path }),
  remove: (path: string) => invoke<void>("remove_path", { path }),
  rename: (from: string, to: string) => invoke<void>("rename_path", { from, to }),
  run: (command: string, cwd: string) => invoke<TerminalResult>("run_command", { command, cwd })
};
