/**
 * The grammars and the two themes the sites highlight code with. The build
 * (`vite/highlight.ts`) and the browser (`highlight-client.ts`) both read this,
 * so a block looks the same whichever of them coloured it.
 */
export const CODE_LANGS = [
  "typescript",
  "tsx",
  "javascript",
  "jsx",
  "css",
  "json",
  "bash",
  "mdx",
] as const;

export type CodeLang = (typeof CODE_LANGS)[number];

/** The same pair EvilCharts uses, so the charts' docs read like the original's. */
export const CODE_THEMES = { light: "min-light", dark: "vesper" } as const;
