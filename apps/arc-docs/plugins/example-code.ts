/**
 * Gives every component page its own code, at build time.
 *
 * A component page is a route file whose examples are written once, as JSX
 * inside `<Example title="…">`. This plugin reads that file before it is
 * compiled and adds two props:
 *
 *   <Example code="…">      the example as a snippet a reader can paste: the
 *                           imports it uses, any helper or data from the same
 *                           file it refers to, then its JSX
 *   <PreviewPage meta={…}>  the example titles (for the on-this-page list),
 *                           the parts the component exports, and what the
 *                           registry says it depends on
 *
 * So the code shown is always the code that runs, and a page needs nothing
 * beyond its examples.
 */
import { existsSync, readFileSync } from "node:fs";
import { basename, join } from "node:path";

import { parseAst, type Plugin } from "vite";

type Node = { type: string; start: number; end: number } & Record<string, any>;

export type ExampleCodeOptions = {
  /** Folder holding the component pages. */
  routes: string;
  /** Folder holding one folder per component. */
  components: string;
  /** Folder holding the built registry items (`<name>.json`). */
  registry: string;
};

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

/** Every name a piece of code mentions. */
function namesIn(node: unknown): Set<string> {
  const names = new Set<string>();
  walk(node, (n) => {
    if (n.type === "Identifier" || n.type === "JSXIdentifier") names.add(n.name);
  });
  return names;
}

const tagName = (element: Node): string | undefined =>
  element.openingElement.name.type === "JSXIdentifier"
    ? element.openingElement.name.name
    : undefined;

const attribute = (element: Node, name: string): Node | undefined =>
  element.openingElement.attributes.find(
    (a: Node) => a.type === "JSXAttribute" && a.name.name === name,
  );

/** Removes the indentation every line shares. */
function dedent(text: string): string {
  const lines = text.replace(/^\n+|\s+$/g, "").split("\n");
  const indents = lines.filter((l) => l.trim()).map((l) => l.match(/^ */)![0].length);
  const cut = Math.min(...indents);
  return lines.map((l) => l.slice(cut)).join("\n");
}

type Import = { source: string; imported: string; local: string; type: boolean };

function importLine(source: string, uses: Import[]): string {
  const fallback = uses.find((u) => u.imported === "default");
  const namespace = uses.find((u) => u.imported === "*");
  const named = uses
    .filter((u) => u.imported !== "default" && u.imported !== "*")
    .map((u) => {
      const name = u.imported === u.local ? u.local : `${u.imported} as ${u.local}`;
      return u.type ? `type ${name}` : name;
    });
  const head = [
    fallback?.local,
    namespace && `* as ${namespace.local}`,
    named.length > 0 && `{ ${named.join(", ")} }`,
  ]
    .filter(Boolean)
    .join(", ");
  const line = `import ${head} from "${source}";`;
  if (line.length <= 88 || named.length === 0) return line;
  const rest = [fallback?.local, namespace && `* as ${namespace.local}`].filter(Boolean);
  return `import ${[...rest, `{\n  ${named.join(",\n  ")},\n}`].join(", ")} from "${source}";`;
}

/** The value exports of a component file that are components (capitalised). */
function partsOf(file: string): string[] {
  if (!existsSync(file)) return [];
  const parts: string[] = [];
  for (const statement of parse(readFileSync(file, "utf8")).body as Node[]) {
    if (statement.type !== "ExportNamedDeclaration" || statement.exportKind === "type") {
      continue;
    }
    for (const specifier of statement.specifiers as Node[]) {
      if (specifier.exportKind === "type") continue;
      const name: string = specifier.exported.name;
      if (/^[A-Z]/.test(name) && !name.endsWith("Context")) parts.push(name);
    }
    const declared = statement.declaration as Node | null;
    if (declared?.type === "FunctionDeclaration" && /^[A-Z]/.test(declared.id.name)) {
      parts.push(declared.id.name);
    }
  }
  return parts;
}

function dependenciesOf(file: string): { npm: string[]; requires: string[] } {
  if (!existsSync(file)) return { npm: [], requires: [] };
  const item = JSON.parse(readFileSync(file, "utf8")) as {
    dependencies?: string[];
    registryDependencies?: string[];
  };
  return {
    npm: item.dependencies ?? [],
    requires: (item.registryDependencies ?? []).map((url) => basename(url, ".json")),
  };
}

export function transformPage(
  code: string,
  name: string,
  options: ExampleCodeOptions,
): string | undefined {
  const program = parse(code);

  const examples: Node[] = [];
  const pages: Node[] = [];
  walk(program, (n) => {
    if (n.type !== "JSXElement") return;
    const tag = tagName(n);
    if (tag === "Example" && !attribute(n, "code") && n.closingElement) examples.push(n);
    if (tag === "PreviewPage" && !attribute(n, "meta")) pages.push(n);
  });
  if (examples.length === 0 && pages.length === 0) return undefined;

  // What the file imports, and what it declares that an example may refer to:
  // top-level functions, constants and types, and the locals of the component
  // that renders the page.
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
        for (const local of namesIn(declarator.id)) declared.set(local, node);
      }
    }
  };
  for (const statement of program.body as Node[]) {
    if (statement.type === "ImportDeclaration") {
      for (const specifier of statement.specifiers as Node[]) {
        imports.set(specifier.local.name, {
          source: statement.source.value,
          local: specifier.local.name,
          imported:
            specifier.type === "ImportDefaultSpecifier"
              ? "default"
              : specifier.type === "ImportNamespaceSpecifier"
                ? "*"
                : specifier.imported.name,
          type: statement.importKind === "type" || specifier.importKind === "type",
        });
      }
      continue;
    }
    const rendersPage = pages.some(
      (p) => p.start >= statement.start && p.end <= statement.end,
    );
    if (!rendersPage) {
      declare(statement);
      continue;
    }
    const fn: Node = statement.declaration ?? statement;
    for (const inner of (fn.body?.body ?? []) as Node[]) {
      if (inner.type !== "ReturnStatement") declare(inner);
    }
  }

  const snippet = (example: Node): string => {
    const used = namesIn(example.children);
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
      if (!used.has(local) || entry.source === "@/docs/preview") continue;
      bySource.set(entry.source, [...(bySource.get(entry.source) ?? []), entry]);
    }

    const jsx = dedent(
      code.slice(example.openingElement.end, example.closingElement.start),
    );
    return [
      [...bySource].map(([source, uses]) => importLine(source, uses)).join("\n"),
      ...[...helpers]
        .sort((a, b) => a.start - b.start)
        .map((node) =>
          dedent(code.slice(code.lastIndexOf("\n", node.start) + 1, node.end)),
        ),
      jsx,
    ]
      .filter(Boolean)
      .join("\n\n");
  };

  const edits: { at: number; text: string }[] = examples.map((example) => ({
    at: example.openingElement.name.end,
    text: ` code={${JSON.stringify(snippet(example))}}`,
  }));

  if (pages.length > 0) {
    const titles = examples.flatMap((example) => {
      const value = attribute(example, "title")?.value;
      return value?.type === "Literal" && typeof value.value === "string"
        ? [value.value]
        : [];
    });
    const meta = {
      toc: titles,
      parts: partsOf(join(options.components, name, `${name}.tsx`)),
      ...dependenciesOf(join(options.registry, `${name}.json`)),
    };
    for (const page of pages) {
      edits.push({
        at: page.openingElement.name.end,
        text: ` meta={${JSON.stringify(meta)}}`,
      });
    }
  }

  // Each edit is inserted on one line, so line numbers in errors stay right.
  let out = code;
  for (const edit of edits.sort((a, b) => b.at - a.at)) {
    out = out.slice(0, edit.at) + edit.text + out.slice(edit.at);
  }
  return out;
}

export function exampleCode(options: ExampleCodeOptions): Plugin {
  return {
    name: "arc-docs:example-code",
    enforce: "pre",
    transform(code, id) {
      const file = id.split("?")[0]!;
      if (!file.startsWith(options.routes) || !file.endsWith(".tsx")) return;
      if (!code.includes("<Example") && !code.includes("<PreviewPage")) return;
      const name = basename(file, ".tsx");
      this.addWatchFile(join(options.registry, `${name}.json`));
      const out = transformPage(code, name, options);
      return out === undefined ? undefined : { code: out, map: null };
    },
  };
}
