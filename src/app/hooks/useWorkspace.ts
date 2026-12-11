import {useCallback,useMemo,useState} from "react";
import {starterWorkspace} from "../starterWorkspace";
import type {WorkspaceFiles} from "../types";
export function useWorkspace(){
 const [files,setFiles]=useState<WorkspaceFiles>(starterWorkspace);
 const [activeFile,setActiveFile]=useState("index.html");
 const current=files[activeFile];
 const updateCurrentFile=useCallback((content:string)=>setFiles(prev=>({...prev,[activeFile]:{...prev[activeFile],content}})),[activeFile]);
 const fileNames=useMemo(()=>Object.keys(files),[files]);
 return {files,fileNames,activeFile,current,setActiveFile,updateCurrentFile};
}