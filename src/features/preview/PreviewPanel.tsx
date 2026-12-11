import { useMemo } from "react";
import { Play } from "lucide-react";
import type { WorkspaceFiles } from "../../app/types";
export function PreviewPanel({ files }: { files: WorkspaceFiles }) {
  const source = useMemo(() => {
    const html = files["index.html"]?.content ?? "";
    const css = files["style.css"]?.content ?? "";
    const js = (files["script.js"]?.content ?? "").replaceAll("</script", "<" + String.fromCharCode(92) + "/script");
    if (!html) return "<main style='font:16px system-ui;padding:2rem;color:#555'>Open an HTML project containing index.html to see its preview.</main>";
    const styled = html.includes("</head>") ? html.replace("</head>", `<style>${css}</style></head>`) : `<style>${css}</style>${html}`;
    return styled.includes("</body>") ? styled.replace("</body>", `<script>${js}</script></body>`) : `${styled}<script>${js}</script>`;
  }, [files]);
  return <section className="preview-panel">
    <div className="panel-heading"><span>LIVE PREVIEW</span><span className="preview-status"><Play size={11} fill="currentColor"/> LIVE</span></div>
    <iframe title="Project preview" sandbox="allow-scripts" srcDoc={source}/>
  </section>;
}
