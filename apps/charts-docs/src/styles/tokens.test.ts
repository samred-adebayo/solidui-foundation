import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { describe, expect, it } from "vite-plus/test";

/**
 * Guards the token contract the chart code depends on.
 *
 * The tokens are the ones every SolidUI site shares (`@solidui/tokens`), which
 * this site's styles.css imports. These assertions are deliberately static:
 * they parse that file rather than rendering it. jsdom cannot compute `oklch()` or resolve `var()` chains, so a
 * getComputedStyle-based test here would pass while telling us nothing. The
 * real end-to-end check (resolveColors reading live values off a probe span)
 * lands in Phase 4 against a browser.
 *
 * What this DOES catch is the actual regression risk: someone edits the token
 * blocks and drops a dark counterpart, or renames the dark selector.
 */

const SITE_CSS = readFileSync(resolve(import.meta.dirname, "./styles.css"), "utf8");
const CSS = readFileSync(
  resolve(import.meta.dirname, "../../../../packages/tokens/src/tokens.css"),
  "utf8",
);
const REGISTRY = JSON.parse(
  readFileSync(
    resolve(import.meta.dirname, "../../../../packages/charts/src/registry.json"),
    "utf8",
  ),
) as { items: { name: string; cssVars?: Record<string, Record<string, string>> }[] };

/** Pulls a top-level `selector { … }` block's body out of the stylesheet. */
function block(selector: string): string {
  const start = CSS.indexOf(`${selector} {`);
  if (start === -1) throw new Error(`missing block: ${selector}`);
  const open = CSS.indexOf("{", start);
  let depth = 0;
  for (let i = open; i < CSS.length; i++) {
    if (CSS[i] === "{") depth++;
    else if (CSS[i] === "}") {
      depth--;
      if (depth === 0) return CSS.slice(open + 1, i);
    }
  }
  throw new Error(`unterminated block: ${selector}`);
}

function tokensIn(body: string): Set<string> {
  return new Set([...body.matchAll(/^\s*(--[a-z0-9-]+)\s*:/gim)].map((m) => m[1]!));
}

const light = tokensIn(block(":root"));
const dark = tokensIn(block(".dark"));

/**
 * resolveColors() paints a probe span with each of these classes and reads
 * getComputedStyle().color. Tailwind resolves `text-<name>` via
 * `--color-<name>`, which we alias to the raw `--<name>` token.
 */
const PROBE_TOKENS = [
  "--muted-foreground",
  "--border",
  "--foreground",
  "--background",
] as const;

describe("chart-critical tokens", () => {
  it.each(PROBE_TOKENS)("%s is defined in light", (token) => {
    expect(light.has(token)).toBe(true);
  });

  it.each(PROBE_TOKENS)("%s is defined in dark", (token) => {
    expect(dark.has(token)).toBe(true);
  });

  it.each(PROBE_TOKENS)("%s is aliased into @theme as --color-*", (token) => {
    const alias = token.replace("--", "--color-");
    expect(CSS).toContain(`${alias}: var(${token});`);
  });
});

describe("dark selector", () => {
  it("stays `.dark` — chart code hardcodes THEMES.dark = '.dark'", () => {
    expect(CSS).toMatch(/^\.dark \{/m);
    expect(CSS).toContain("@custom-variant dark (&:is(.dark *));");
  });
});

describe("shared tokens", () => {
  it("are what this site's stylesheet imports", () => {
    expect(SITE_CSS).toContain('@import "@solidui/tokens/tokens.css";');
    // A second `:root` palette here would quietly win over the shared one.
    expect(SITE_CSS).not.toMatch(/--background\s*:/);
  });
});

describe("light/dark parity", () => {
  it("every light token has a dark counterpart", () => {
    const missing = [...light].filter((token) => !dark.has(token));
    expect(missing).toEqual([]);
  });

  it("dark introduces no tokens light lacks", () => {
    const extra = [...dark].filter((token) => !light.has(token));
    expect(extra).toEqual([]);
  });
});

describe("chart series colours", () => {
  // `var(--chart-1)` in a chart's config should mean the same colour on these
  // sites as in a project that installed the chart, which gets its values from
  // the registry's `charts-core` item.
  const installed = REGISTRY.items.find((item) => item.name === "charts-core")?.cssVars;

  const valueOf = (body: string, token: string) =>
    body.match(new RegExp(`${token}\\s*:\\s*([^;]+);`))?.[1]?.trim();

  it("finds the registry's values", () => {
    expect(Object.keys(installed?.light ?? {})).toHaveLength(5);
    expect(Object.keys(installed?.dark ?? {})).toHaveLength(5);
  });

  it.each(["chart-1", "chart-2", "chart-3", "chart-4", "chart-5"])(
    "--%s matches what the registry installs, in both themes",
    (name) => {
      expect(valueOf(block(":root"), `--${name}`)).toBe(installed?.light?.[name]);
      expect(valueOf(block(".dark"), `--${name}`)).toBe(installed?.dark?.[name]);
      expect(CSS).toContain(`--color-${name}: var(--${name});`);
    },
  );
});

describe("the `primary` pair", () => {
  // The chart tooltip's label and the loading spinner are styled with
  // `text-primary` / `border-t-primary`, as in EvilCharts.
  it("is aliased, so those classes resolve", () => {
    expect(CSS).toContain("--color-primary: var(--foreground);");
    expect(CSS).toContain("--color-primary-foreground: var(--background);");
  });
});
