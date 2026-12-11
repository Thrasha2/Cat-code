import { useState } from "react";
import { ChevronDown, Terminal as TerminalIcon } from "lucide-react";
import { nativeWorkspace } from "../../app/services/nativeWorkspace";
type Props = { cwd: string | null; onClose: () => void };
export function TerminalPanel({ cwd, onClose }: Props) {
  const [command, setCommand] = useState("");
  const [output, setOutput] = useState("CatCode command runner — commands run in a fresh shell process.\n");
  const [busy, setBusy] = useState(false);
  async function run() {
    if (!command.trim() || !cwd || busy) return;
    const current = command; setCommand(""); setBusy(true);
    setOutput(prev => prev + `\n> ${current}\n`);
    try {
      const result = await nativeWorkspace.run(current, cwd);
      setOutput(prev => prev + result.stdout + (result.stderr ? `\n${result.stderr}` : "") + `\n[exit ${result.code ?? "unknown"}]\n`);
    } catch (e) { setOutput(prev => prev + String(e) + "\n"); }
    finally { setBusy(false); }
  }
  return <section className="terminal-panel">
    <div className="panel-heading"><span><TerminalIcon size={13}/> TERMINAL</span><button className="mini-action" onClick={onClose}><ChevronDown size={15}/></button></div>
    <pre className="terminal-output">{output}</pre>
    <form className="terminal-input-row" onSubmit={e => {e.preventDefault(); void run();}}>
      <span>❯</span><input value={command} onChange={e => setCommand(e.target.value)} placeholder={cwd ? "Enter a command…" : "Open a folder to use the terminal"} disabled={!cwd || busy}/>
      <button className="toolbar-button" disabled={!cwd || busy}>Run</button>
    </form>
  </section>;
}
