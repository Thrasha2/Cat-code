import type { WorkspaceFiles } from "./types";
export const starterWorkspace: WorkspaceFiles = {
  "index.html": { name: "index.html", path: "index.html", language: "html", content: `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>My Cat Project</title>
</head>
<body>
  <main>
    <h1>Hello, world! 🐾</h1>
    <p>Welcome to your new CatCode project.</p>
    <button id="pet">Pet the cat</button>
  </main>
  <script src="script.js"></script>
</body>
</html>` },
  "style.css": { name: "style.css", path: "style.css", language: "css", content: `body { font-family: system-ui, sans-serif; background: #fff4f8; color: #493747; padding: 2rem; }
h1 { color: #bd6795; }
button { padding: .6rem 1rem; border: 0; border-radius: 8px; cursor: pointer; }` },
  "script.js": { name: "script.js", path: "script.js", language: "javascript", content: `document.querySelector("#pet")?.addEventListener("click", () => {
  console.log("Purr! You have excellent taste.");
  alert("Prrrr 🐈");
});` }
};
