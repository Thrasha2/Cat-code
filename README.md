# CatCode 🐈

A lightweight, modular desktop IDE with a Base2Tone Suburb Dark interface.

## Project direction

- **Desktop shell:** Tauri 2 + Rust
- **UI:** React + TypeScript + Vite
- **Editor:** Monaco Editor
- **Theme:** Base2Tone Suburb Dark by Bram de Haan, adapted from the Kitty theme palette
- **Initial target:** Windows installers (NSIS/MSI)
- **Planned target:** Linux, using the same frontend and Tauri codebase

## Architecture

- `src/app` — application composition, shared types, workspace state
- `src/features/explorer` — file explorer UI
- `src/features/editor` — Monaco editor integration
- `src/features/preview` — live HTML/CSS/JavaScript preview
- `src/theme` — centralized theme tokens and editor theme
- `src/styles` — global layout and design tokens
- `src-tauri` — native desktop application and platform packaging

New capabilities should be implemented as feature modules rather than accumulated in one large component. Keep platform-specific behavior behind native commands or small adapters so Linux support can be added without rewriting the UI.

## Development prerequisites

- Node.js LTS
- Rust toolchain
- Windows: Microsoft C++ Build Tools and WebView2 Runtime
- Tauri platform prerequisites: see the [Tauri prerequisites guide](https://v2.tauri.app/start/prerequisites/)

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

The Tauri bundle is currently configured for Windows NSIS and MSI installers. Linux packaging will be enabled after the Windows workflow is established; the app is intentionally based on cross-platform Tauri APIs.

## Theme attribution

The Base2Tone Suburb Dark palette is by Bram de Haan and is distributed under the MIT License. CatCode adapts its palette for the application chrome and Monaco Editor. See [Base2Tone for Kitty](https://github.com/atelierbram/Base2Tone-kitty).

## Current milestone

The modular foundation includes the desktop shell, explorer, Monaco editor, centralized theme tokens, starter workspace, and live web preview.

Planned modules include native workspace/file access, terminal, language tooling, settings, extensions, and update delivery. These are intentionally not bundled into the initial UI milestone.
