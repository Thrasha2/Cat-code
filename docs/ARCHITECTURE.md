# CatCode architecture

## Dependency direction

Keep dependencies moving inward:

1. **Native platform layer** (`src-tauri`) owns operating-system integration.
2. **Feature modules** own a user-facing capability such as the editor, explorer, preview, terminal, or settings.
3. **App layer** composes features and owns shared application state and types.
4. **Theme and shared UI** provide reusable visual tokens and components.

Feature modules should not import implementation details from other feature modules. Shared contracts belong in `src/app/types.ts` or a future `src/shared` package.

## Adding a feature

For a new capability:

- Create `src/features/<feature-name>`.
- Keep its UI, hooks, types, and services inside that feature.
- Export a small public component or API from the feature.
- Compose it in `src/app/App.tsx`.
- Add platform-specific behavior through a native adapter rather than calling operating-system APIs directly from React components.

## Platform compatibility

The React frontend must remain platform-neutral. Put filesystem access, process launching, terminal sessions, and OS-specific paths behind Tauri commands or dedicated adapters. Avoid hard-coded Windows paths and shell assumptions.

Windows is the first release target. Linux support should reuse the same frontend and native command contracts, adding Linux packaging and any required platform-specific Rust implementation only where needed.

## Theme

Keep palette values centralized in `src/theme/base2toneSuburbDark.ts`. Components should use CSS variables from `src/styles/global.css` rather than introducing unrelated colors. The editor theme and application chrome should remain visually consistent.
