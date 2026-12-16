import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, resolve } from "node:path";

import { describe, expect, it } from "vite-plus/test";

/**
 * Every semantic color utility used by an @solidui/ui component this site
 * renders must resolve to a token this site actually defines.
 *
 * The tokens are the shared ones in @solidui/tokens. This first existed when
 * the site still carried EvilCharts' own tokens, where it caught `bg-brand`,
 * `bg-success` and `bg-warning` missing: Button's brand variant and three Badge
 * variants would have rendered with no background at all. It stays as the
 * guard for the next time a component reaches for a token nobody defined.
 *
 * Only the components this site uses are checked (USED below). Add a name when
 * a page starts importing a new one. A failure means either add the token to
 * the shared tokens or drop the variant.
 */

const UI_DIR = resolve(
  import.meta.dirname,
  "../../../../../packages/ui/src/components/ui",
);
const CSS = readFileSync(
  resolve(import.meta.dirname, "../../../../../packages/tokens/src/tokens.css"),
  "utf8",
);

/** The components this site renders, plus `spinner`, which button and badge import. */
const USED = [
  "accordion",
  "alert",
  "badge",
  "button",
  "card",
  "command",
  "dialog",
  "dropdown-menu",
  "kbd",
  "popover",
  "scroll-area",
  "select",
  "separator",
  "skeleton",
  "spinner",
  "tabs",
  "toggle-group",
  "tooltip",
];

const COLOR_PREFIXES =
  "bg|text|border|ring|fill|stroke|outline|from|to|via|divide|caret|decoration|shadow|accent";

/** Tailwind built-ins and non-color suffixes that share the utility prefixes. */
const NOT_TOKENS = new Set([
  // Palette names — available without a custom token.
  "red",
  "blue",
  "green",
  "yellow",
  "orange",
  "purple",
  "pink",
  "gray",
  "slate",
  "zinc",
  "neutral",
  "stone",
  "amber",
  "lime",
  "emerald",
  "teal",
  "cyan",
  "sky",
  "indigo",
  "violet",
  "fuchsia",
  "rose",
  // Keywords.
  "current",
  "transparent",
  "inherit",
  "initial",
  "white",
  "black",
  "none",
  "auto",
  "solid",
  "dashed",
  "dotted",
  "double",
  "hidden",
  "clip-padding",
  // Sizing / position / typography suffixes that collide with the prefixes,
  // e.g. text-base, border-b-2, shadow-xs, slide-in-from-top-2.
  "base",
  "xs",
  "sm",
  "md",
  "lg",
  "xl",
  "full",
  "px",
  "clip",
  "ellipsis",
  "wrap",
  "nowrap",
  "balance",
  "pretty",
  "words",
  "break",
  "word",
  "center",
  "left",
  "right",
  "start",
  "end",
  "top",
  "bottom",
  "b",
  "t",
  "l",
  "r",
  "x",
  "y",
  "s",
  "e",
]);

function tsxFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((entry) => {
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) return tsxFiles(path);
    return path.endsWith(".tsx") ? [path] : [];
  });
}

/** Strips comments so prose ("…from the start…") can't look like a utility. */
function stripComments(source: string): string {
  return source.replace(/\/\*[\s\S]*?\*\//g, " ").replace(/\/\/.*$/gm, " ");
}

const definedTokens = new Set(
  [...CSS.matchAll(/^\s*(--color-[a-z0-9-]+)\s*:/gim)].map((m) =>
    m[1]!.replace("--color-", ""),
  ),
);

const referenced = new Map<string, string>(); // token -> first file seen in

for (const file of USED.flatMap((name) => tsxFiles(join(UI_DIR, name)))) {
  const source = stripComments(readFileSync(file, "utf8"));
  const pattern = new RegExp(`\\b(?:${COLOR_PREFIXES})-([a-z][a-z0-9-]*)`, "g");
  for (const match of source.matchAll(pattern)) {
    const token = match[1]!.split("/")[0]!.replace(/-\d+$/, "");
    if (NOT_TOKENS.has(token)) continue;
    if (/^\d/.test(token)) continue;
    if (!referenced.has(token)) referenced.set(token, file.replace(UI_DIR, "ui"));
  }
}

describe("vendored components only use tokens we define", () => {
  it("finds tokens to check (guards against the scan silently matching nothing)", () => {
    expect(referenced.size).toBeGreaterThan(5);
    expect(definedTokens.size).toBeGreaterThan(15);
  });

  it("references no undefined color token", () => {
    const undefinedTokens = [...referenced.entries()]
      .filter(([token]) => !definedTokens.has(token))
      .map(([token, file]) => `${token} (${file})`);

    expect(undefinedTokens).toEqual([]);
  });

  it.each(["brand", "brand-foreground", "success", "warning"])(
    "%s is defined",
    (token) => {
      expect(definedTokens.has(token)).toBe(true);
    },
  );
});
