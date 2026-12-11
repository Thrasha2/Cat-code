import { useCallback, useEffect, useMemo, useState } from "react";
import { starterWorkspace } from "../starterWorkspace";
import { languageForPath } from "../services/language";
import { nativeWorkspace } from "../services/nativeWorkspace";
import { loadWorkspace, saveWorkspace } from "../services/workspaceStorage";
import type { NativeFileEntry, WorkspaceFile, WorkspaceFiles } from "../types";

export function useWorkspace() {
  const [files, setFiles] = useState<WorkspaceFiles>(() => loadWorkspace(starterWorkspace));
  const [root, setRoot] = useState<string | null>(null);
  const [currentDirectory, setCurrentDirectory] = useState<string | null>(null);
  const [entries, setEntries] = useState<NativeFileEntry[]>([]);
  const [activePath, setActivePath] = useState("index.html");
  const [openPaths, setOpenPaths] = useState<string[]>(["index.html"]);
  const [error, setError] = useState<string | null>(null);
  const current = files[activePath] ?? Object.values(files)[0] ?? starterWorkspace["index.html"];

  useEffect(() => { if (!root) saveWorkspace(files); }, [files, root]);

  const refresh = useCallback(async (folder = currentDirectory ?? root) => {
    if (!folder) return;
    try { setEntries(await nativeWorkspace.list(folder)); setError(null); }
    catch (e) { setError(String(e)); }
  }, [currentDirectory, root]);

  const openFolder = useCallback(async (folder: string) => {
    setRoot(folder);
    setCurrentDirectory(folder);
    setFiles({});
    setOpenPaths([]);
    setActivePath("");
    try { setEntries(await nativeWorkspace.list(folder)); setError(null); }
    catch (e) { setError(String(e)); }
  }, []);

  const navigateDirectory = useCallback(async (folder: string) => {
    try {
      setEntries(await nativeWorkspace.list(folder));
      setCurrentDirectory(folder);
      setError(null);
    } catch (e) { setError(String(e)); }
  }, []);

  const openFile = useCallback(async (path: string) => {
    if (files[path]) { setActivePath(path); return; }
    try {
      const content = await nativeWorkspace.read(path);
      const name = path.split(/[\\/]/).pop() ?? path;
      const file: WorkspaceFile = { name, path, language: languageForPath(path), content };
      setFiles(prev => ({ ...prev, [path]: file }));
      setOpenPaths(prev => prev.includes(path) ? prev : [...prev, path]);
      setActivePath(path);
      setError(null);
    } catch (e) { setError(String(e)); }
  }, [files]);

  const updateCurrentFile = useCallback((content: string) => {
    setFiles(prev => ({ ...prev, [activePath]: { ...prev[activePath], content, dirty: true } }));
  }, [activePath]);

  const saveFile = useCallback(async (path = activePath) => {
    const file = files[path];
    if (!file || !root) return;
    try {
      await nativeWorkspace.write(file.path, file.content);
      setFiles(prev => ({ ...prev, [path]: { ...prev[path], dirty: false } }));
      setError(null);
    } catch (e) { setError(String(e)); }
  }, [activePath, files, root]);

  const createNewFile = useCallback(async (name: string, directory = currentDirectory ?? root) => {
    if (!directory || !name.trim()) return;
    const path = directory.replace(/[\\/]$/, "") + "/" + name.trim();
    try { await nativeWorkspace.createFile(path); await refresh(directory); await openFile(path); }
    catch (e) { setError(String(e)); }
  }, [currentDirectory, openFile, refresh, root]);

  const closeTab = useCallback((path: string) => {
    setOpenPaths(prev => {
      const next = prev.filter(p => p !== path);
      if (activePath === path) setActivePath(next[next.length - 1] ?? "");
      return next;
    });
  }, [activePath]);

  const fileNames = useMemo(() => root ? entries.filter(e => !e.is_dir).map(e => e.path) : Object.keys(files), [entries, files, root]);
  return { files, entries, root, currentDirectory, error, fileNames, activePath, activeFile: activePath, openPaths, current, setActiveFile: openFile, openFile, openFolder, navigateDirectory, updateCurrentFile, saveFile, createNewFile, closeTab, refresh, setError };
}
