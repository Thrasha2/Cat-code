import Editor from "@monaco-editor/react";
import { monacoTheme, palette } from "../../theme/base2toneSuperbDarkKitty";
type Props = { fileName: string; language: string; value: string; onChange: (value: string) => void; fontSize?: number };
export function EditorPanel({ fileName, language, value, onChange, fontSize = 14 }: Props) {
  return <section className="editor-panel">
    <div className="editor-tab"><span className="tab-dot"/>{fileName || "No file open"}</div>
    <Editor height="100%" language={language} value={value} onChange={v => onChange(v ?? "")}
      beforeMount={monaco => monaco.editor.defineTheme("catcode-superb-dark-kitty", monacoTheme)}
      theme="catcode-superb-dark-kitty"
      options={{ automaticLayout: true, minimap: { enabled: false }, fontSize, fontFamily: "Cascadia Code, Consolas, monospace", lineNumbers: "on", roundedSelection: false, scrollBeyondLastLine: false, padding: { top: 14, bottom: 14 }, tabSize: 2, wordWrap: "off", cursorBlinking: "smooth", renderLineHighlight: "gutter", overviewRulerBorder: false, smoothScrolling: true }}
      loading={<div className="editor-loading" style={{color:palette.foreground}}>Opening your editor…</div>}/>
  </section>;
}
