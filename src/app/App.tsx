import { useMemo, useState } from "react";
import { Cat, FolderOpen, FilePlus2, Save, Terminal as TerminalIcon, Settings2, X, PanelRight } from "lucide-react";
import { open } from "@tauri-apps/plugin-dialog";
import { useWorkspace } from "./hooks/useWorkspace";
import { EditorPanel } from "../features/editor/EditorPanel";
import { Explorer } from "../features/explorer/Explorer";
import { PreviewPanel } from "../features/preview/PreviewPanel";
import { TerminalPanel } from "../features/terminal/TerminalPanel";
import { nativeWorkspace } from "./services/nativeWorkspace";

export default function App() {
  const workspace = useWorkspace();
  const [previewVisible, setPreviewVisible] = useState(true);
  const [terminalVisible, setTerminalVisible] = useState(false);
  const [settingsVisible, setSettingsVisible] = useState(false);
  const [fontSize, setFontSize] = useState(14);
  const active = workspace.files[workspace.activePath];
  const previewFiles = useMemo(() => {
    const mapped = { ...workspace.files };
    if (workspace.root) for (const file of Object.values(mapped)) mapped[file.name] = file;
    return mapped;
  }, [workspace.files, workspace.root]);

  async function chooseFolder() {
    const selected = await open({ directory: true, multiple: false, title: "Open project folder" });
    if (typeof selected === "string") await workspace.openFolder(selected);
  }
  async function createFile() {
    const name = window.prompt("New file name (example: main.py):");
    if (name) await workspace.createNewFile(name);
  }
  async function openEntry(entry: {path:string;is_dir:boolean}) {
    if (entry.is_dir) await workspace.navigateDirectory(entry.path);
    else await workspace.openFile(entry.path);
  }
  async function saveAll() { for (const path of workspace.openPaths) await workspace.saveFile(path); }
  async function navigateUp() {
    if (!workspace.currentDirectory || workspace.currentDirectory === workspace.root) return;
    const parent = workspace.currentDirectory.replace(/[\\/]+$/, "").replace(/[\\/][^\\/]*$/, "") || workspace.root;
    await workspace.navigateDirectory(parent);
  }

  return <main className="app-shell">
    <header className="titlebar">
      <div className="brand"><Cat size={19}/><span>CatCode</span></div>
      <div className="titlebar-center">{workspace.root ? workspace.root : "A cozy place to build things"}</div>
      <div className="titlebar-actions">
        <button className="toolbar-button" onClick={() => void chooseFolder()}><FolderOpen size={13}/> Open folder</button>
        <button className="toolbar-button" onClick={() => void createFile()} disabled={!workspace.root}><FilePlus2 size={13}/> New file</button>
        <button className="toolbar-button" onClick={() => void saveAll()} disabled={!workspace.root}><Save size={13}/> Save all</button>
        <button className="toolbar-button" onClick={() => setTerminalVisible(v => !v)}><TerminalIcon size={13}/> Terminal</button>
        <button className="icon-button" title="Settings" onClick={() => setSettingsVisible(true)}><Settings2 size={16}/></button>
      </div>
    </header>
    <div className={`workbench ${previewVisible?"":"preview-hidden"} ${terminalVisible?"terminal-open":""}`}>
      <Explorer entries={workspace.root ? workspace.entries : Object.values(workspace.files).map(f => ({name:f.name,path:f.path,is_dir:false}))} activePath={workspace.activePath} onOpen={entry => void openEntry(entry)} onNewFile={() => void createFile()} root={workspace.root} currentDirectory={workspace.currentDirectory} onUp={() => void navigateUp()}/>
      <section className="center-stack">
        <div className="tab-strip">
          {workspace.openPaths.map(path => <button key={path} className={`file-tab ${path===workspace.activePath?"selected":""}`} onClick={() => void workspace.setActiveFile(path)}><span className="tab-dot"/>{path.split(/[\\/]/).pop()}{workspace.files[path]?.dirty?" •":""}<span className="tab-close" onClick={e => {e.stopPropagation();workspace.closeTab(path);}}><X size={12}/></span></button>)}
        </div>
        {active ? <EditorPanel fileName={active.name} language={active.language} value={active.content} onChange={workspace.updateCurrentFile} fontSize={fontSize}/> : <div className="welcome"><Cat size={44}/><h2>Welcome to CatCode</h2><p>Open a folder to start working on a project.</p><button className="toolbar-button" onClick={() => void chooseFolder()}><FolderOpen size={14}/> Open folder</button></div>}
        {terminalVisible && <TerminalPanel cwd={workspace.currentDirectory ?? workspace.root} onClose={() => setTerminalVisible(false)}/>}
      </section>
      {previewVisible && <PreviewPanel files={previewFiles}/>}
    </div>
    {workspace.error && <div className="error-strip" role="alert">{workspace.error}<button onClick={() => workspace.setError(null)}>Dismiss</button></div>}
    <footer className="statusbar"><span><span className="status-dot"/>{workspace.root ? workspace.root : "Starter workspace"}</span><span>{active?.language.toUpperCase() ?? "NO FILE"} · {fontSize}px</span><span><button onClick={() => setPreviewVisible(v=>!v)}><PanelRight size={12}/> {previewVisible?"Hide preview":"Show preview"}</button></span></footer>
    {settingsVisible && <div className="modal-backdrop" onClick={() => setSettingsVisible(false)}><section className="settings-modal" onClick={e => e.stopPropagation()}><div className="panel-heading">SETTINGS <button className="mini-action" onClick={() => setSettingsVisible(false)}><X size={14}/></button></div><label>Editor font size <strong>{fontSize}px</strong><input type="range" min="11" max="22" value={fontSize} onChange={e=>setFontSize(Number(e.target.value))}/></label><p>Theme: Base2Tone Superb Dark Kitty</p><p className="muted">More editor settings will be added as separate modules.</p></section></div>}
  </main>;
}
