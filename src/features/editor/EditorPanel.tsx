import Editor from "@monaco-editor/react";
import {monacoTheme,palette} from "../../theme/base2toneSuburbDark";
type Props={fileName:string;language:string;value:string;onChange:(value:string)=>void};
export function EditorPanel({fileName,language,value,onChange}:Props){return <section className="editor-panel">
 <div className="editor-tab"><span className="tab-dot"/>{fileName}</div>
 <Editor height="100%" language={language} value={value} onChange={v=>onChange(v??"")}
  beforeMount={monaco=>monaco.editor.defineTheme("catcode-suburb-dark",monacoTheme)} theme="catcode-suburb-dark"
  options={{automaticLayout:true,minimap:{enabled:false},fontSize:14,fontFamily:"Cascadia Code, Consolas, monospace",lineNumbers:"on",roundedSelection:false,scrollBeyondLastLine:false,padding:{top:14,bottom:14},tabSize:2,wordWrap:"off",bracketPairColorization:{enabled:false},cursorBlinking:"smooth",renderLineHighlight:"gutter",overviewRulerBorder:false}}
  loading={<div className="editor-loading" style={{color:palette.foreground}}>Opening your editor…</div>}/>
 </section>}