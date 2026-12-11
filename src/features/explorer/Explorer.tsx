import { File, FileCode2, Folder, FolderOpen, Plus, ArrowUp } from "lucide-react";
import type { NativeFileEntry } from "../../app/types";
type Props = { entries: NativeFileEntry[]; activePath: string; onOpen: (entry: NativeFileEntry) => void; onNewFile: () => void; root: string | null; currentDirectory: string | null; onUp: () => void };
export function Explorer({ entries, activePath, onOpen, onNewFile, root, currentDirectory, onUp }: Props) {
  return <aside className="sidebar">
    <div className="sidebar-heading"><FolderOpen size={14}/> EXPLORER <button className="mini-action" title="New file" onClick={onNewFile}><Plus size={14}/></button></div>
    <div className="workspace-label">{root ? root.split(/[\\/]/).pop()?.toUpperCase() : "STARTER WORKSPACE"}</div>
    {root && currentDirectory && currentDirectory !== root && <button className="file-entry" onClick={onUp}><ArrowUp size={15}/><span>..</span></button>}
    {!root && <div className="empty-explorer">Open a folder to work with files on your computer.</div>}
    {entries.map(entry => <button key={entry.path} className={`file-entry ${activePath===entry.path?"active":""}`} onClick={() => onOpen(entry)}>
      {entry.is_dir ? <Folder size={15}/> : entry.name.includes(".") ? <FileCode2 size={15}/> : <File size={15}/>}
      <span>{entry.name}</span>
    </button>)}
    <div className="sidebar-footer">Made with ฅ^•ﻌ•^ฅ</div>
  </aside>;
}
