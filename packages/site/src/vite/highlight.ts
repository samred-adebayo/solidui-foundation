/**
 * Syntax highlighting at build time, for the three sites' Vite configs.
 *
 * Shiki carries every grammar and theme it knows, so a site that highlights in
 * the browser pays for that on first paint. Run here, the pages ship plain
 * HTML. Two plugins do it:
 *
 *   shikiRaw()       `import source from "./file.tsx?shiki"` gives the file as
 *                    `{ html, code }`. With `import.meta.glob(…, { query })`
 *                    each file is its own lazy chunk.
 *   highlightCode()  fills in `html` on `<CodeBlock code={…}>` (and any other
 *                    component named) when the code is a string the build can
 *                    read: a literal, or a constant in the same file.
 *
 * Both themes are rendered at once: with `defaultColor: false` Shiki emits
 * `--shiki-light` and `--shiki-dark` on every token, and `code.css` picks one
 * by the `.dark` class. Code that changes while a page is used cannot be done
 * here; `highlight-client.ts` does that in the browser with the same themes.
 *
 * A Vite config imports this file by its path (`../../packages/site/src/vite/
 * highlight.ts`) so it is bundled with the config, and `shiki` is resolved
 * from the app: each app lists it as a dev dependency.
 */
import { readFile } from "node:fs/promises";

import { createHighlighter, type Highlighter } from "shiki";
import { parseAst, type Plugin } from "vite";

import { CODE_LANGS, type CodeLang, CODE_THEMES } from "../code-langs.ts";

export { CODE_LANGS, CODE_THEMES };

const QUERY = "?shiki";

/** File extensions `?shiki` accepts, and the grammar each uses. */
const BY_EXTENSION: Record<string, CodeLang> = {
  ts: "typescript",
  tsx: "tsx",
  js: "javascript",
  jsx: "jsx",
  css: "css",
  json: "json",
  sh: "bash",
  bash: "bash",
  mdx: "mdx",
};

/**
 * One highlighter for the whole build: creating one per file loads every
 * grammar again. The first call costs a couple of seconds, the rest are a few
 * milliseconds each.
 */
let highlighter: Promise<Highlighter> | undefined;

/** `code` as HTML carrying both themes. An unknown `lang` throws. */
export async function highlight(code: string, lang: string): Promise<string> {
  if (!(CODE_LANGS as readonly string[]).includes(lang)) {
    throw new Error(
      `highlight: no grammar loaded for "${lang}" (have ${CODE_LANGS.join(", ")})`,
    );
  }
  highlighter ??= createHighlighter({
    themes: Object.values(CODE_THEMES),
    langs: [...CODE_LANGS],
  });
  return (await highlighter).codeToHtml(code, {
    lang,
    themes: CODE_THEMES,
    defaultColor: false,
  });
}

/**
 * Inside Vite a `?shiki` import goes by this id: the file's path between a
 * prefix and `.js`. Under its own name (`button.css?shiki`) the CSS plugin and
 * the JSX transform would each take it for theirs by its extension.
 */
const VIRTUAL = "\0shiki:";

export function shikiRaw(): Plugin {
  return {
    name: "solidui-site:shiki-raw",
    enforce: "pre",
    async resolveId(source, importer) {
      if (!source.endsWith(QUERY)) return;
      const resolved = await this.resolve(source.slice(0, -QUERY.length), importer, {
        skipSelf: true,
      });
      return resolved ? `${VIRTUAL}${resolved.id}.js` : undefined;
    },
    async load(id) {
      if (!id.startsWith(VIRTUAL)) return;
      const file = id.slice(VIRTUAL.length, -".js".length);
      const extension = file.split(".").pop() ?? "";
      const lang = BY_EXTENSION[extension];
      // Better to fail the build than to ship a block with no colour in it.
      if (!lang) {
        throw new Error(`shiki-raw: no grammar for ".${extension}" (${file})`);
      }
      this.addWatchFile(file);
      const code = await readFile(file, "utf8");
      const html = await highlight(code, lang);
      // `code` is for the copy button, which copies the source, not the markup.
      return `export const html = ${JSON.stringify(html)};
export const code = ${JSON.stringify(code)};
export default html;`;
    },
  };
}

type Node = { type: string; start: number; end: number } & Record<string, any>;

function walk(node: unknown, visit: (node: Node) => void): void {
  if (!node || typeof node !== "object") return;
  if (Array.isArray(node)) {
    for (const child of node) walk(child, visit);
    return;
  }
  const typed = node as Node;
  if (typeof typed.type === "string") visit(typed);
  for (const key in typed) {
    if (key !== "type" && key !== "start" && key !== "end") walk(typed[key], visit);
  }
}

export type HighlightCodeOptions = {
  /** Only files under these directories are read. */
  include: string[];
  /**
   * The components to fill in. Each takes `code` (the source), optionally
   * `lang` (a string literal, `tsx` when left out) and `html`.
   */
  components: string[];
};

/**
 * Adds `html={…}` beside `code={…}` on the named components, in every file
 * under `include`. Code the build cannot read (a function call, a value from
 * another file, state) is left alone and the block shows it plain.
 *
 * Put it after any plugin that writes `code` attributes itself.
 */
export function highlightCode(options: HighlightCodeOptions): Plugin {
  const names = new Set(options.components);
  return {
    name: "solidui-site:highlight-code",
    enforce: "pre",
    async transform(code, id) {
      // The router asks for a route file under several queries (one per part
      // it splits out); each is the whole file, and each needs the edit.
      const [file = "", query = ""] = id.split("?");
      if (!file.endsWith(".tsx") || /(^|&)(raw|url|inline)\b/.test(query)) return;
      if (!options.include.some((directory) => file.startsWith(directory))) return;
      if (!options.components.some((name) => code.includes(`<${name}`))) return;

      const program = parseAst(code, { lang: "tsx" }) as unknown as Node;

      // The string constants at the top of the file.
      const constants = new Map<string, Node>();
      for (const statement of program.body as Node[]) {
        const declaration: Node =
          statement.type === "ExportNamedDeclaration" && statement.declaration
            ? statement.declaration
            : statement;
        if (declaration.type !== "VariableDeclaration" || declaration.kind !== "const") {
          continue;
        }
        for (const declarator of declaration.declarations as Node[]) {
          if (declarator.id.type === "Identifier" && declarator.init) {
            constants.set(declarator.id.name, declarator.init);
          }
        }
      }

      const seen = new Set<Node>();
      const text = (node: Node | null | undefined): string | undefined => {
        if (!node || seen.has(node)) return undefined;
        if (node.type === "JSXExpressionContainer") return text(node.expression);
        if (node.type === "Literal") {
          return typeof node.value === "string" ? node.value : undefined;
        }
        if (node.type === "Identifier") {
          seen.add(node);
          const value = text(constants.get(node.name));
          seen.delete(node);
          return value;
        }
        if (node.type === "TemplateLiteral") {
          let out = "";
          for (const [index, quasi] of (node.quasis as Node[]).entries()) {
            out += quasi.value.cooked;
            if (index < node.expressions.length) {
              const part = text(node.expressions[index]);
              if (part === undefined) return undefined;
              out += part;
            }
          }
          return out;
        }
        return undefined;
      };

      const edits: { at: number; text: string }[] = [];
      const pending: Promise<void>[] = [];
      walk(program, (node) => {
        if (node.type !== "JSXOpeningElement") return;
        if (node.name.type !== "JSXIdentifier" || !names.has(node.name.name)) return;
        const attributes = new Map<string, Node>();
        for (const attribute of node.attributes as Node[]) {
          if (attribute.type === "JSXAttribute") {
            attributes.set(attribute.name.name, attribute);
          }
        }
        const source = attributes.get("code");
        if (!source || attributes.has("html")) return;
        const value = text(source.value);
        if (value === undefined) return;
        const lang = attributes.has("lang") ? text(attributes.get("lang")!.value) : "tsx";
        if (lang === undefined) return;
        pending.push(
          highlight(value, lang).then((html) => {
            edits.push({ at: source.end, text: ` html={${JSON.stringify(html)}}` });
          }),
        );
      });
      if (pending.length === 0) return;
      await Promise.all(pending);

      // Each edit goes in on one line, so line numbers in errors stay right.
      let out = code;
      for (const edit of edits.sort((a, b) => b.at - a.at)) {
        out = out.slice(0, edit.at) + edit.text + out.slice(edit.at);
      }
      return { code: out, map: null };
    },
  };
}
