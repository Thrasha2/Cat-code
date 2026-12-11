import {useState} from "react";
import {Cat,Play,Settings2} from "lucide-react";
import {Explorer} from "../features/explorer/Explorer";
import {EditorPanel} from "../features/editor/EditorPanel";
import {PreviewPanel} from "../features/preview/PreviewPanel";
import {useWorkspace} from "./hooks/useWorkspace";
export default function App(){
 const workspace=useWorkspace();const [previewVisible,setPreviewVisible]=useState(true);const current=workspace.current;
 return <main className="app-shell">
  <header className="titlebar"><div className="brand"><Cat size={19}/><span>CatCode</span></div><div className="titlebar-center">A cozy place to build things</div>
   <div className="titlebar-actions"><button className="toolbar-button run-button" onClick={()=>setPreviewVisible(true)}><Play size={13} fill="currentColor"/> Run</button><button className="icon-button" title="Settings (coming soon)"><Settings2 size={16}/></button></div>
  </header>
  <div className={`workbench ${previewVisible?"":"preview-hidden"}`}>
   <Explorer files={workspace.fileNames} activeFile={workspace.activeFile} onSelect={workspace.setActiveFile}/>
   <EditorPanel fileName={current.name} language={current.language} value={current.content} onChange={workspace.updateCurrentFile}/>
   {previewVisible&&<PreviewPanel files={workspace.files}/>}
  </div>
  <footer className="statusbar"><span><span className="status-dot"/> Ready</span><span>{current.language.toUpperCase()}</span><button onClick={()=>setPreviewVisible(v=>!v)}>{previewVisible?"Hide preview":"Show preview"}</button></footer>
 </main>;
}