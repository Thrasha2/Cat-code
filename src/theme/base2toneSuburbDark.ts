import type { editor } from "monaco-editor";
export const palette={
  background:"#1e202f",foreground:"#878ba6",selection:"#292c3d",cursor:"#d14781",
  url:"#d2d8fe",border:"#444864",muted:"#4f5472",pink:"#fb6fa9",pinkBright:"#fe81b5",
  pinkSoft:"#ffb3d2",blue:"#7586f5",blueBright:"#8696fd",blueSoft:"#a0acfe",
  textBright:"#ebedff",panel:"#292c3d",panelRaised:"#34384d"
} as const;
export const monacoTheme:editor.IStandaloneThemeData={
  base:"vs-dark",inherit:false,
  rules:[
    {token:"",foreground:"878ba6",background:"1e202f"},
    {token:"comment",foreground:"4f5472",fontStyle:"italic"},
    {token:"string",foreground:"fb6fa9"},{token:"number",foreground:"ffb3d2"},
    {token:"keyword",foreground:"7586f5"},{token:"type",foreground:"8696fd"},
    {token:"function",foreground:"fe81b5"},{token:"delimiter",foreground:"4f5472"},
    {token:"operator",foreground:"d2d8fe"},{token:"tag",foreground:"8696fd"},
    {token:"attribute.name",foreground:"fb6fa9"},{token:"attribute.value",foreground:"ffb3d2"}
  ],
  colors:{
    "editor.background":palette.background,"editor.foreground":palette.foreground,
    "editorLineNumber.foreground":palette.muted,"editorLineNumber.activeForeground":palette.textBright,
    "editorCursor.foreground":palette.cursor,"editor.selectionBackground":palette.selection,
    "editor.lineHighlightBackground":"#292c3d80","editorIndentGuide.background1":"#444864",
    "editorIndentGuide.activeBackground1":"#7586f5","editorGutter.background":palette.background,
    "editorWidget.background":palette.panel,"editorWidget.border":palette.border,"focusBorder":palette.blue
  }
};