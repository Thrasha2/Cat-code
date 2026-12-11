import type { editor } from "monaco-editor";
/**
 * CatCode's Superb Dark Kitty adaptation.
 * The upstream Base2Tone Kitty collection currently exposes named variants
 * such as Suburb Dark; this file centralizes the requested Superb-inspired
 * dark blue / violet / pink palette so it can be swapped without UI rewrites.
 */
export const palette = {
  background: "#171824", foreground: "#c0c2d5", panel: "#202234", raised: "#2b2e45",
  border: "#3d415f", muted: "#686d91", textBright: "#f0efff", selection: "#30334d",
  cursor: "#f16da9", pink: "#f16da9", pinkBright: "#ff8cbe", pinkSoft: "#ffc0dc",
  blue: "#8292f5", blueBright: "#a0adff", blueSoft: "#c0c8ff", purple: "#b39afc",
  green: "#a4d6b2", yellow: "#f2cf91", red: "#f17d91", cyan: "#8bd7dc"
} as const;
export const monacoTheme: editor.IStandaloneThemeData = {
  base: "vs-dark", inherit: false,
  rules: [
    { token: "", foreground: "c0c2d5", background: "171824" },
    { token: "comment", foreground: "686d91", fontStyle: "italic" },
    { token: "string", foreground: "ffc0dc" }, { token: "number", foreground: "f2cf91" },
    { token: "keyword", foreground: "a0adff" }, { token: "type", foreground: "8bd7dc" },
    { token: "function", foreground: "ff8cbe" }, { token: "delimiter", foreground: "8589a8" },
    { token: "operator", foreground: "b39afc" }, { token: "tag", foreground: "8292f5" },
    { token: "attribute.name", foreground: "f16da9" }, { token: "attribute.value", foreground: "ffc0dc" }
  ],
  colors: {
    "editor.background": "#171824", "editor.foreground": "#c0c2d5",
    "editorLineNumber.foreground": "#686d91", "editorLineNumber.activeForeground": "#f0efff",
    "editorCursor.foreground": "#f16da9", "editor.selectionBackground": "#30334d",
    "editor.lineHighlightBackground": "#20223480", "editorIndentGuide.background1": "#3d415f",
    "editorIndentGuide.activeBackground1": "#8292f5", "editorGutter.background": "#171824",
    "editorWidget.background": "#202234", "editorWidget.border": "#3d415f", "focusBorder": "#8292f5"
  }
};
