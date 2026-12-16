/**
 * Build-time syntax highlighting. The three sites share it, so it lives in the
 * site package; this file keeps the names the charts plugins already import.
 */
export {
  CODE_LANGS as SHIKI_LANGS,
  CODE_THEMES as SHIKI_THEMES,
  highlight,
  shikiRaw,
} from "../../../../packages/site/src/vite/highlight.ts";
