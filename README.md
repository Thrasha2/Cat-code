# CatCode 🐈

A lightweight, modular desktop code editor with the **Base2Tone Suburb Dark Kitty** palette.

## Project direction

- **Desktop shell:** Tauri 2 + Rust
- **UI:** React + TypeScript + Vite
- **Editor:** Monaco Editor
- **Theme:** Base2Tone Suburb Dark from the Kitty theme collection
- **Initial platform:** Windows 10/11 (NSIS and MSI installers)
- **Planned platform:** Linux, using the same frontend and Tauri codebase

## Architecture

The frontend is organized by responsibility so features can grow independently:

- `src/app` — application composition, shared types, workspace state
- `src/app/services` — persistence and app-level services
- `src/features/explorer` — file explorer UI
- `src/features/editor` — Monaco editor integration
- `src/features/preview` — isolated live web preview
- `src/theme` — centralized Base2Tone palette and Monaco theme
- `src/styles` — global layout and design tokens
- `src-tauri` — native desktop application and platform packaging

New capabilities should be implemented as feature modules rather than accumulated in one large component. Keep platform-specific behavior behind native commands or small adapters so Linux support can be added without rewriting the UI.

## Development prerequisites

- Node.js LTS
- Rust toolchain
- Windows: Microsoft C++ Build Tools and WebView2 Runtime
- Tauri platform prerequisites: [Tauri prerequisites](https://v2.tauri.app/start/prerequisites/)

## Run the desktop app

```bash
npm install
npm run tauri dev
```

Run only the frontend during UI work:

```bash
npm run dev
```

## Build Windows installers

```bash
npm run tauri build
```

The initial bundle targets Windows NSIS and MSI installers. Linux packaging will be enabled in a later milestone; the app is being built on cross-platform Tauri APIs from the start.

## Theme attribution

The Base2Tone Kitty color scheme is by Bram de Haan and is distributed under the MIT License. CatCode adapts the **Suburb Dark** palette for application chrome and Monaco syntax highlighting.

- [Base2Tone Kitty themes](https://github.com/atelierbram/Base2Tone-kitty)
- [Base2Tone project](https://base2t.one/)

## Current milestone

The current foundation includes the Tauri desktop shell, modular React features, Monaco editor, centralized theme tokens, starter workspace, live web preview, and local workspace persistence.

Planned modules include native workspace/file access, terminal, language tooling, settings, extensions, and update delivery. These are intentionally separate milestones rather than bundled into the first editor foundation.
