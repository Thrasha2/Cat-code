# CatCode 🐈

A lightweight, modular desktop IDE built with **Tauri 2, Rust, React, TypeScript, and Monaco Editor**.

## Platform plan

- **Current target:** Windows 10/11, packaged as NSIS and MSI installers.
- **Designed for:** Linux support using the same Tauri + Rust + React codebase.
- **Not a separate rewrite:** platform-specific functionality belongs behind the native service layer.

## Features in this milestone

- Monaco code editor with language selection based on file extension.
- Multi-file tabs and dirty-state indicators.
- Open project folders using the native folder picker.
- Browse directories, open files, create files, and save open files.
- Native text-file read/write and directory listing through Rust commands.
- Integrated command runner (each submitted command runs in a fresh shell process).
- HTML/CSS/JavaScript live preview in a sandboxed iframe.
- Adjustable editor font size.
- Local persistence for the built-in starter workspace.
- Modular feature folders and centralized theme tokens.

## Architecture

- `src/app` — application composition, shared types, workspace state
- `src/app/services` — native workspace bridge, language detection, persistence
- `src/features/editor` — Monaco editor
- `src/features/explorer` — project file browser
- `src/features/preview` — isolated web preview
- `src/features/terminal` — command runner panel
- `src/theme` — centralized editor and application palette
- `src-tauri` — Rust native commands, desktop shell, packaging

New capabilities should be added as separate feature modules. Keep platform-specific behavior in `src/app/services` and Tauri commands rather than coupling it to UI components.

## Development prerequisites

- Node.js 22 or newer
- Rust stable toolchain
- Windows: Microsoft C++ Build Tools and WebView2 Runtime
- Platform setup: [Tauri prerequisites](https://v2.tauri.app/start/prerequisites/)

## Run in development

```bash
npm install
npm run tauri dev
```

Frontend-only development:

```bash
npm run dev
```

## Build Windows installers

```bash
npm run tauri build
```

Installers are generated under `src-tauri/target/release/bundle/`.

## Theme status and attribution

The UI and Monaco editor use one centralized dark blue / violet / pink palette in `src/theme/base2toneSuperbDarkKitty.ts`. The upstream [Base2Tone Kitty theme collection](https://github.com/atelierbram/Base2Tone-kitty) is by Bram de Haan and distributed under the MIT License. The precise upstream Superb Dark Kitty variant file has not yet been verified, so the current palette is a replaceable CatCode adaptation rather than a claim of byte-for-byte upstream color fidelity.

## Known limitations

- The terminal panel executes one command per submission; it is not yet a persistent interactive PTY.
- The file browser currently navigates one directory level at a time.
- File operations beyond create/open/save (rename, delete, multi-file search) are future work.
- Language tooling, debugging, extensions, and automatic updates are future milestones.
- The starter project uses browser local storage; real project files are saved directly to disk.

## Build verification

A Windows GitHub Actions workflow runs the TypeScript/Vite build and Tauri installer build on pushes and pull requests to `main`.
