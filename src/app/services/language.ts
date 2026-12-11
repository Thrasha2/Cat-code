const languageByExtension: Record<string, string> = {
  ts: "typescript", tsx: "typescript", js: "javascript", jsx: "javascript",
  rs: "rust", py: "python", html: "html", css: "css", json: "json",
  md: "markdown", toml: "ini", yml: "yaml", yaml: "yaml", sh: "shell",
  ps1: "powershell", sql: "sql", c: "c", h: "c", cpp: "cpp", hpp: "cpp",
  java: "java", cs: "csharp", go: "go", rb: "ruby", php: "php", xml: "xml"
};
export function languageForPath(path: string): string {
  const ext = path.split(".").pop()?.toLowerCase() ?? "";
  return languageByExtension[ext] ?? "plaintext";
}
