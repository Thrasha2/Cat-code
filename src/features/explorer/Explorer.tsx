import {FileCode2,FileImage,FileJson,FolderOpen} from "lucide-react";
type Props={files:string[];activeFile:string;onSelect:(name:string)=>void};
function icon(name:string){if(name.endsWith(".html"))return <FileCode2 size={15}/>;if(name.endsWith(".css"))return <FileImage size={15}/>;return <FileJson size={15}/>}
export function Explorer({files,activeFile,onSelect}:Props){return <aside className="sidebar">
 <div className="sidebar-heading"><FolderOpen size={14}/> EXPLORER</div><div className="workspace-label">CATCODE WORKSPACE</div>
 {files.map(name=><button className={`file-entry ${activeFile===name?"active":""}`} key={name} onClick={()=>onSelect(name)}>{icon(name)}<span>{name}</span></button>)}
 <div className="sidebar-footer">Made with ฅ^•ﻌ•^ฅ</div></aside>}