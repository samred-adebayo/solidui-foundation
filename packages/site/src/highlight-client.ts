/**
 * Highlighting in the browser, for code that changes while a page is used: a
 * usage line that follows a control, CSS built from the values someone picked.
 * Everything else is highlighted by the build (`vite/highlight.ts`).
 *
 * Shiki is fetched the first time a block asks for it, and only the two
 * grammars such blocks use. The themes are the build's (`code-langs.ts`), so
 * the two kinds of block match.
 */
import { createSignal } from "solid-js";

import { CODE_THEMES } from "./code-langs";

/** The grammars loaded in the browser. */
export type LiveLang = "tsx" | "css";

export type Highlight = (code: string, lang: LiveLang) => string;

async function create(): Promise<Highlight> {
  const [core, engine, tsx, css, light, dark] = await Promise.all([
    import("shiki/core"),
    import("shiki/engine/javascript"),
    import("shiki/langs/tsx.mjs"),
    import("shiki/langs/css.mjs"),
    import("shiki/themes/min-light.mjs"),
    import("shiki/themes/vesper.mjs"),
  ]);
  const highlighter = await core.createHighlighterCore({
    themes: [light.default, dark.default],
    langs: [tsx.default, css.default],
    engine: engine.createJavaScriptRegexEngine(),
  });
  return (code, lang) =>
    highlighter.codeToHtml(code, { lang, themes: CODE_THEMES, defaultColor: false });
}

const [highlighter, setHighlighter] = createSignal<Highlight>();
let loading: Promise<void> | undefined;

/**
 * The highlighter once it has loaded, `undefined` until then. Calling it starts
 * the download, so call it only in the browser, after mount: a server render
 * must not start it, and the first client render must match the server's.
 */
export function useHighlighter(): () => Highlight | undefined {
  loading ??= create().then(
    (ready) => {
      setHighlighter(() => ready);
    },
    // Without it the block stays as plain text, which is still readable.
    () => {},
  );
  return highlighter;
}
