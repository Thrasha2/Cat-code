import { useCallback, useEffect, useMemo, useState } from "react";
import { starterWorkspace } from "../starterWorkspace";
import type { WorkspaceFiles } from "../types";
import { loadWorkspace, saveWorkspace } from "../services/workspaceStorage";

export function useWorkspace() {
  const [files, setFiles] = useState<WorkspaceFiles>(() => loadWorkspace(starterWorkspace));
  const [activeFile, setActiveFile] = useState("index.html");
  const current = files[activeFile] ?? Object.values(files)[0] ?? starterWorkspace["index.html"];

  useEffect(() => {
    saveWorkspace(files);
  }, [files]);

  const updateCurrentFile = useCallback((content: string) => {
    setFiles((previous) => ({
      ...previous,
      [activeFile]: { ...previous[activeFile], content },
    }));
  }, [activeFile]);

  const fileNames = useMemo(() => Object.keys(files), [files]);

  return { files, fileNames, activeFile, current, setActiveFile, updateCurrentFile };
}
