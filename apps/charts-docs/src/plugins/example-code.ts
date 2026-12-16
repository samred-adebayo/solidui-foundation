/**
 * Gives every chart example its own code, at build time.
 *
 * An example is written once, as JSX inside `<Example title="…">` in a file
 * under `content/docs/_examples`. This plugin reads that file before it is
 * compiled and adds two props to each one:
 *
 *   code="…"   the example as a snippet a reader can paste: the imports it
 *              uses, any signal, helper or list from the same file it refers
 *              to, then its JSX
 *   html="…"   the same snippet, highlighted
 *
 * So the code shown is always the code that runs. Three things are left out of
 * it on purpose, because they belong to this site and not to the reader:
 *
 *   - `renderer={DOCS_RENDERER}`, which only exists so the pages render under
 *     the tests (see _demos/renderer.ts)
 *   - imports of the sample rows (`./<chart>.data`); the snippet keeps
 *     `data={MONTHLY}` as a stand-in for the reader's own
 *   - the `Example` wrapper itself
 *
 * Package imports are rewritten to where `shadcn add` puts the files.
 *
 * The approach is the one apps/arc-docs/plugins/example-code.ts takes for the
 * component pages.
 */
import { parseAst, type Plugin } from "vite";

import { highlight } from "./shiki.ts";

type Node = { type: string; start: number; end: number } & Record<string, any>;

const parse = (code: string): Node => parseAst(code, { lang: "tsx" }) as unknown as Node;

/** Visits every node under `node`; return false from `visit` to skip a subtree. */
function walk(node: unknown, visit: (node: Node) => boolean | void): void {
  if (!node || typeof node !== "object") return;
  if (Array.isArray(node)) {
    for (const child of node) walk(child, visit);
    return;
  }
  const n = node as Node;
  if (typeof n.type === "string" && visit(n) === false) return;
  for (const key in n) {
    const value = n[key];
    if (value && typeof value === "object") walk(value, visit);
  }
}

/**
 * Every name a piece of code refers to.
 *
 * Only references count. An attribute's own name (`stackType="stacked"`), a
 * property read off something (`e.value`) and an object key are skipped:
 * counting them would pull a signal called `stackType` into every example
 * that merely sets that prop.
 */
function namesIn(node: unknown): Set<string> {
  const names = new Set<string>();
  const visit = (n: Node): boolean | void => {
    switch (n.type) {
      case "Identifier":
      case "JSXIdentifier":
        names.add(n.name);
        return;
      case "JSXAttribute":
        walk(n.value, visit);
        return false;
      case "MemberExpression":
        walk(n.object, visit);
        if (n.computed) walk(n.property, visit);
        return false;
      case "JSXMemberExpression":
        walk(n.object, visit);
        return false;
      case "Property":
        if (n.computed) walk(n.key, visit);
        walk(n.value, visit);
        return false;
    }
  };
  walk(node, visit);
  return names;
}

/** The names a declaration introduces: `const [a, setA] = …` gives `a` and `setA`. */
function bindingNames(pattern: Node): string[] {
  const names: string[] = [];
  walk(pattern, (n) => {
    if (n.type === "TSTypeAnnotation") return false;
    if (n.type === "Identifier") names.push(n.name);
  });
  return names;
}

/** Removes the indentation every line shares. */
function dedent(text: string): string {
  const lines = text.replace(/^\n+|\s+$/g, "").split("\n");
  const indents = lines.filter((l) => l.trim()).map((l) => l.match(/^ */)![0].length);
  const cut = Math.min(...indents);
  return lines.map((l) => l.slice(cut)).join("\n");
}

type Import = { source: string; imported: string; local: string; type: boolean };

function importLine(source: string, uses: Import[]): string {
  const named = uses.map((u) => {
    const name = u.imported === u.local ? u.local : `${u.imported} as ${u.local}`;
    return u.type ? `type ${name}` : name;
  });
  const line = `import { ${named.join(", ")} } from "${source}";`;
  if (line.length <= 88) return line;
  return `import {\n  ${named.join(",\n  ")},\n} from "${source}";`;
}

/** Imports that are this site's own, and so never part of a snippet. */
const isSiteImport = (source: string) =>
  source.endsWith(".data") ||
  source.endsWith("/renderer") ||
  source === "~/components/docs/example";

/** Where a package's files land in a project that installed them. */
function installedPath(source: string): string {
  return source
    .replace(/^@solidui\/charts\/lib\//, "~/components/solid-charts/lib/")
    .replace(/^@solidui\/charts\//, "~/components/solid-charts/charts/")
    .replace(/^@solidui\/ui\//, "~/components/ui/");
}

/** The name the renderer switch is imported under. */
const RENDERER = "DOCS_RENDERER";

/** `renderer={DOCS_RENDERER}`, with the line break or space in front of it. */
const RENDERER_PROP = new RegExp(`\\s+renderer=\\{${RENDERER}\\}`, "g");

/** The snippet for each `<Example>` in a file, in order, with where to add it. */
export function exampleSnippets(code: string): { at: number; snippet: string }[] {
  const program = parse(code);

  const examples: Node[] = [];
  walk(program, (n) => {
    if (n.type !== "JSXElement") return;
    const name = n.openingElement.name;
    const hasCode = n.openingElement.attributes.some(
      (a: Node) => a.type === "JSXAttribute" && a.name.name === "code",
    );
    if (name.type === "JSXIdentifier" && name.name === "Example" && !hasCode) {
      if (n.closingElement) examples.push(n);
    }
  });
  if (examples.length === 0) return [];

  // What the file imports, and what it declares that an example may refer to:
  // top-level functions, constants and types, and the locals of the component
  // that returns the examples.
  const imports = new Map<string, Import>();
  const declared = new Map<string, Node>();
  const declare = (statement: Node) => {
    const node: Node =
      statement.type === "ExportNamedDeclaration" && statement.declaration
        ? statement.declaration
        : statement;
    if (
      node.type === "FunctionDeclaration" ||
      node.type === "TSTypeAliasDeclaration" ||
      node.type === "TSInterfaceDeclaration"
    ) {
      declared.set(node.id.name, node);
    } else if (node.type === "VariableDeclaration") {
      for (const declarator of node.declarations as Node[]) {
        for (const local of bindingNames(declarator.id)) declared.set(local, node);
      }
    }
  };
  for (const statement of program.body as Node[]) {
    if (statement.type === "ImportDeclaration") {
      for (const specifier of statement.specifiers as Node[]) {
        if (specifier.type !== "ImportSpecifier") continue;
        imports.set(specifier.local.name, {
          source: statement.source.value,
          local: specifier.local.name,
          imported: specifier.imported.name,
          type: statement.importKind === "type" || specifier.importKind === "type",
        });
      }
      continue;
    }
    const holdsExamples = examples.some(
      (e) => e.start >= statement.start && e.end <= statement.end,
    );
    if (!holdsExamples) {
      declare(statement);
      continue;
    }
    const fn: Node = statement.declaration ?? statement;
    for (const inner of (fn.body?.body ?? []) as Node[]) {
      if (inner.type !== "ReturnStatement") declare(inner);
    }
  }

  return examples.map((example) => {
    const used = namesIn(example.children);
    used.delete(RENDERER);
    // Follow references: a helper may use another helper.
    const helpers = new Set<Node>();
    const queue = [...used];
    while (queue.length > 0) {
      const node = declared.get(queue.pop()!);
      if (!node || helpers.has(node)) continue;
      helpers.add(node);
      for (const inner of namesIn(node)) {
        if (!used.has(inner)) {
          used.add(inner);
          queue.push(inner);
        }
      }
    }

    const bySource = new Map<string, Import[]>();
    for (const [local, entry] of imports) {
      if (!used.has(local) || isSiteImport(entry.source)) continue;
      const source = installedPath(entry.source);
      bySource.set(source, [...(bySource.get(source) ?? []), entry]);
    }

    const jsx = dedent(
      code.slice(example.openingElement.end, example.closingElement.start),
    );
    const snippet = [
      [...bySource].map(([source, uses]) => importLine(source, uses)).join("\n"),
      ...[...helpers]
        .sort((a, b) => a.start - b.start)
        .map((node) =>
          dedent(code.slice(code.lastIndexOf("\n", node.start) + 1, node.end)),
        ),
      jsx,
    ]
      .filter(Boolean)
      .join("\n\n")
      .replace(RENDERER_PROP, "");

    return { at: example.openingElement.name.end, snippet };
  });
}

export function exampleCode(examplesDir: string): Plugin {
  return {
    name: "charts-docs:example-code",
    enforce: "pre",
    async transform(code, id) {
      const file = id.split("?")[0]!;
      if (!file.startsWith(examplesDir) || !file.endsWith(".tsx")) return;
      const snippets = exampleSnippets(code);
      if (snippets.length === 0) return;

      const edits = await Promise.all(
        snippets.map(async ({ at, snippet }) => ({
          at,
          text: ` code={${JSON.stringify(snippet)}} html={${JSON.stringify(
            await highlight(snippet, "tsx"),
          )}}`,
        })),
      );

      // Each edit is inserted on one line, so line numbers in errors stay right.
      let out = code;
      for (const edit of edits.sort((a, b) => b.at - a.at)) {
        out = out.slice(0, edit.at) + edit.text + out.slice(edit.at);
      }
      return { code: out, map: null };
    },
  };
}
