/**
 * Reads a component file for its page's "Parts and props" table: every part
 * it exports, what each is built on, and the props each adds of its own.
 *
 * The components are written to one shape, which is what makes this readable
 * by a program: a part is a function whose one parameter is typed as the props
 * of what it wraps, sometimes with a few props added.
 *
 *   function DialogContent(
 *     props: ComponentProps<typeof DialogPrimitive.Content> & {
 *       showCloseButton?: boolean;      ← an own prop
 *     },
 *   ) { … }
 *
 * From that: the part is built on Ark's `Dialog.Content`, and adds
 * `showCloseButton`. A doc comment on the part or on a prop becomes its
 * description; a `cva` call becomes the variant props with their options and
 * defaults; `x ?? "value"` and a `mergeProps({ x: "value" }, props)` in the
 * body become defaults.
 *
 * It reads types as they are written, without a type checker, so it follows
 * names declared in the same file and stops at anything imported. That is
 * enough for the library's own files; a part it cannot read is still listed,
 * with nothing beside it.
 *
 * Ark's docs are linked by the module a file imports: `@ark-ui/solid/dialog`
 * is https://ark-ui.com/docs/components/dialog. All 38 in use were checked to
 * exist when this was written; a new one is worth opening once.
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";

import { parseAst } from "vite";

type Node = { type: string; start: number; end: number } & Record<string, any>;

export type PartProp = {
  name: string;
  type: string;
  required: boolean;
  default?: string;
  doc?: string;
};

/**
 * What a part is built on: an Ark UI part (`Dialog.Content`), an HTML or SVG
 * element (`div`), or another component (`Button`), whose `page` is its page
 * on this site when it has one.
 */
export type PartBase = {
  kind: "ark" | "element" | "component";
  name: string;
  page?: string;
};

export type PartDoc = {
  name: string;
  doc?: string;
  base?: PartBase;
  props: PartProp[];
};

export type ComponentDoc = {
  /** The files read, by name: `["dialog.tsx"]`. */
  files: string[];
  parts: PartDoc[];
  /** The Ark UI components the file is built on, as `{ name, slug }`. */
  ark: { name: string; slug: string }[];
  /** What else the file exports as a value: hooks, variant functions, contexts. */
  also: string[];
};

const parse = (code: string): Node => parseAst(code, { lang: "tsx" }) as unknown as Node;

/**
 * The doc comment that ends right before `at`, as one paragraph of text, and
 * the default it states ("Default 36.", "@default 5"), which is taken out of
 * the text: the page has a place for defaults.
 */
function docBefore(code: string, at: number): { doc?: string; default?: string } {
  const before = code.slice(0, at);
  const match = /\/\*\*((?:(?!\*\/)[\s\S])*)\*\/\s*(?:export\s+)?$/.exec(before);
  if (!match) return {};
  const text = match[1]!
    .split("\n")
    .map((line) => line.replace(/^\s*\*? ?/, "").trimEnd())
    .join("\n")
    .trim();
  // The first paragraph: what follows is usually usage or rationale.
  let stated: string | undefined;
  const first = text
    .split(/\n\s*\n/)[0]!
    .replace(/\s+/g, " ")
    .replace(
      /\s*(?:@default\s+(\S+)|Defaults?:? (?:to |is )?([^\s.]+)(?:\.|$))/g,
      (_, tag: string | undefined, sentence: string | undefined) => {
        stated = tag ?? sentence;
        return "";
      },
    )
    .trim();
  return { doc: first === "" ? undefined : first, default: stated };
}

const literal = String.raw`("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|-?\d+(?:\.\d+)?|true|false)`;

/** What a props type comes to: what it is built on, and the props it adds. */
type Read = { base?: PartBase; props: PartProp[] };

type Analysis = {
  doc: Omit<ComponentDoc, "files">;
  /** Reads a type the file declares, for a file that imports it. */
  named: (name: string) => Read | undefined;
  /** Whether the file declares a component of this name. */
  declares: (name: string) => boolean;
};

/** How many files deep a type is followed. The library needs one. */
const MAX_DEPTH = 3;

function analyse(file: string, depth = 0): Analysis | undefined {
  if (!existsSync(file) || depth > MAX_DEPTH) return undefined;
  const code = readFileSync(file, "utf8");
  const program = parse(code);
  const text = (node: Node) => code.slice(node.start, node.end);

  // ── What the file declares and imports ───────────────────────────────────
  /** Local name → Ark component name, for `import { Dialog as DialogPrimitive }`. */
  const arkNames = new Map<string, string>();
  /** Local name → the Ark module it comes from, types included: `SelectRootProps` → `select`. */
  const arkModules = new Map<string, string>();
  const ark: ComponentDoc["ark"] = [];
  const imported = new Set<string>();
  /** Local name → the library file it comes from: `Button` → `button/button`. */
  const pages = new Map<string, string>();
  const pageOf = (local: string) => pages.get(local)?.split("/")[0];
  /** The folder holding one folder per component. */
  const library = dirname(dirname(file));
  const types = new Map<string, Node>();
  /** `typed` is what a `const` is declared as: `Component<ToasterProps>`. */
  const values = new Map<string, { node: Node; statement: Node; typed?: Node }>();
  const exported: string[] = [];

  for (const statement of program.body as Node[]) {
    if (statement.type === "ImportDeclaration") {
      const source: string = statement.source.value;
      const slug = /^@ark-ui\/solid\/([a-z-]+)$/.exec(source)?.[1];
      const page = /^@\/components\/ui\/([a-z-]+\/[a-z-]+)$/.exec(source)?.[1];
      for (const specifier of statement.specifiers as Node[]) {
        imported.add(specifier.local.name);
        if (page) pages.set(specifier.local.name, page);
        if (slug) arkModules.set(specifier.local.name, slug);
        const name: string | undefined = specifier.imported?.name;
        if (slug && name && /^[A-Z]/.test(name) && specifier.importKind !== "type") {
          arkNames.set(specifier.local.name, name);
          if (slug === "progress") {
            // Ark documents its one Progress as two pages, by shape.
            const shapes = [
              [".Circle", "circular"],
              [".Track", "linear"],
            ] as const;
            for (const [part, shape] of shapes) {
              const entry = { name: `Progress (${shape})`, slug: `progress-${shape}` };
              if (code.includes(part) && !ark.some((seen) => seen.slug === entry.slug)) {
                ark.push(entry);
              }
            }
          } else if (slug !== "factory" && !ark.some((entry) => entry.slug === slug)) {
            ark.push({ name, slug });
          }
        }
      }
      continue;
    }
    const isExport = statement.type === "ExportNamedDeclaration";
    const declaration: Node | null = isExport ? statement.declaration : statement;
    if (isExport && statement.exportKind !== "type") {
      for (const specifier of statement.specifiers as Node[]) {
        if (specifier.exportKind !== "type") exported.push(specifier.exported.name);
      }
    }
    if (!declaration) continue;
    if (
      declaration.type === "TSInterfaceDeclaration" ||
      declaration.type === "TSTypeAliasDeclaration"
    ) {
      types.set(declaration.id.name, declaration);
    } else if (declaration.type === "FunctionDeclaration") {
      values.set(declaration.id.name, { node: declaration, statement });
      if (isExport) exported.push(declaration.id.name);
    } else if (declaration.type === "VariableDeclaration") {
      for (const declarator of declaration.declarations as Node[]) {
        if (declarator.id.type !== "Identifier" || !declarator.init) continue;
        values.set(declarator.id.name, {
          node: declarator.init,
          statement,
          typed: declarator.id.typeAnnotation?.typeAnnotation,
        });
        if (isExport) exported.push(declarator.id.name);
      }
    }
  }

  // ── cva variants ─────────────────────────────────────────────────────────
  const property = (object: Node | undefined, name: string): Node | undefined =>
    object?.type === "ObjectExpression"
      ? (object.properties as Node[]).find(
          (entry) => (entry.key?.name ?? entry.key?.value) === name,
        )?.value
      : undefined;
  const keyOf = (entry: Node): string => String(entry.key.name ?? entry.key.value);

  function variantProps(name: string): PartProp[] {
    const call = values.get(name)?.node;
    if (call?.type !== "CallExpression" || call.callee.name !== "cva") return [];
    const config: Node | undefined = call.arguments[1];
    const variants = property(config, "variants");
    const defaults = property(config, "defaultVariants");
    if (variants?.type !== "ObjectExpression") return [];
    return (variants.properties as Node[]).map((variant) => {
      const options =
        variant.value.type === "ObjectExpression"
          ? (variant.value.properties as Node[]).map(keyOf)
          : [];
      const booleans = options.every((option) => option === "true" || option === "false");
      const chosen = property(defaults, keyOf(variant));
      return {
        name: keyOf(variant),
        type: booleans ? "boolean" : options.map((option) => `"${option}"`).join(" | "),
        required: false,
        default: chosen ? text(chosen) : undefined,
      };
    });
  }

  // ── Reading a props type ─────────────────────────────────────────────────
  const qualified = (node: Node): string[] =>
    node.type === "TSQualifiedName"
      ? [...qualified(node.left), node.right.name]
      : node.type === "Identifier"
        ? [node.name]
        : [];

  function baseOf(target: Node | undefined): PartBase | undefined {
    if (!target) return undefined;
    if (target.type === "TSLiteralType" && typeof target.literal.value === "string") {
      return { kind: "element", name: target.literal.value };
    }
    if (target.type !== "TSTypeQuery") return undefined;
    const [head = "", ...rest] = qualified(target.exprName);
    const arkName = arkNames.get(head);
    if (arkName === "ark") return { kind: "element", name: rest.join(".") };
    if (arkName) return { kind: "ark", name: [arkName, ...rest].join(".") };
    if (head === "") return undefined;
    return { kind: "component", name: [head, ...rest].join("."), page: pageOf(head) };
  }

  /**
   * A type as the page shows it. A name for a short union declared in the same
   * file is replaced by the union: `RingTone` says less than its six options.
   */
  function shown(annotation: Node): string {
    const written = text(annotation).replace(/\s+/g, " ");
    if (annotation.type !== "TSTypeReference" || annotation.typeArguments) return written;
    const alias = types.get(written);
    if (alias?.type !== "TSTypeAliasDeclaration") return written;
    const target: Node = alias.typeAnnotation;
    const simple = (node: Node) =>
      node.type === "TSLiteralType" || node.type.endsWith("Keyword");
    const union = target.type === "TSUnionType" ? (target.types as Node[]) : [target];
    if (!union.every(simple)) return written;
    const inline = union.map((node) => text(node)).join(" | ");
    return inline.length <= 96 ? inline : written;
  }

  function members(body: Node[]): PartProp[] {
    return body.flatMap((member) => {
      if (member.type !== "TSPropertySignature" && member.type !== "TSMethodSignature") {
        return [];
      }
      const name: string | undefined = member.key?.name ?? member.key?.value;
      if (name === undefined) return [];
      const annotation: Node | undefined = member.typeAnnotation?.typeAnnotation;
      return [
        {
          name: String(name),
          type: annotation ? shown(annotation) : "function",
          required: !member.optional,
          ...docBefore(code, member.start),
        },
      ];
    });
  }

  const seen = new Set<string>();
  function read(node: Node | undefined): Read {
    if (!node) return { props: [] };
    if (node.type === "TSTypeLiteral") return { props: members(node.members) };
    if (node.type === "TSIntersectionType") {
      const parts = (node.types as Node[]).map(read);
      return {
        base: parts.find((part) => part.base)?.base,
        props: parts.flatMap((part) => part.props),
      };
    }
    if (node.type !== "TSTypeReference") return { props: [] };
    const name = qualified(node.typeName).join(".");
    const args: Node[] = node.typeArguments?.params ?? [];
    if (name === "ComponentProps" || name === "HTMLArkProps") {
      return { base: baseOf(args[0]), props: [] };
    }
    if (name === "VariantProps" && args[0]?.type === "TSTypeQuery") {
      return { props: variantProps(qualified(args[0].exprName)[0] ?? "") };
    }
    // Wrappers that keep the props they are given.
    if (["Omit", "Partial", "Pick", "Required", "Readonly"].includes(name)) {
      const inner = read(args[0]);
      if (name !== "Omit" && name !== "Pick") return inner;
      const keys = new Set(
        [...text(args[1] ?? node).matchAll(/"([^"]+)"/g)].map((match) => match[1]),
      );
      return {
        base: inner.base,
        props: inner.props.filter((prop) => keys.has(prop.name) === (name === "Pick")),
      };
    }
    const declared = types.get(name);
    if (!declared || seen.has(name)) {
      // One of Ark's own props types: `SelectItemGroupProps` from the select
      // module is the props of `Select.ItemGroup`.
      const arkModule = arkModules.get(name);
      if (arkModule) {
        const root = arkModule.replace(/(^|-)([a-z])/g, (_, _dash, letter: string) =>
          letter.toUpperCase(),
        );
        const part = new RegExp(`^${root}(\\w+)Props$`).exec(name)?.[1];
        return {
          base: part ? { kind: "ark", name: `${root}.${part}` } : undefined,
          props: [],
        };
      }
      // A type from another file of the library. `ButtonProps` beside a
      // `Button` there means "built on Button"; anything else (a set of
      // variant props, say) is read where it is declared.
      const source = pages.get(name);
      const other = source
        ? analyse(join(library, `${source}.tsx`), depth + 1)
        : undefined;
      const component = /^([A-Z]\w*)Props$/.exec(name)?.[1];
      if (component && other?.declares(component)) {
        return {
          base: { kind: "component", name: component, page: pageOf(name) },
          props: [],
        };
      }
      return other?.named(name) ?? { props: [] };
    }
    seen.add(name);
    let result: Read;
    if (declared.type === "TSInterfaceDeclaration") {
      const parents = ((declared.extends ?? []) as Node[]).map((heritage) =>
        read({
          type: "TSTypeReference",
          start: heritage.start,
          end: heritage.end,
          typeName: heritage.expression,
          typeArguments: heritage.typeArguments,
        }),
      );
      result = {
        base: parents.find((parent) => parent.base)?.base,
        props: [
          ...parents.flatMap((parent) => parent.props),
          ...members(declared.body.body),
        ],
      };
    } else {
      result = read(declared.typeAnnotation);
    }
    seen.delete(name);
    return result;
  }

  /** Defaults written in a part's body: `x ?? 2`, `mergeProps({ x: 2 }, props)`. */
  function defaultsIn(body: string): Map<string, string> {
    const found = new Map<string, string>();
    for (const merge of body.matchAll(/mergeProps\(\s*\{([^{}]*)\}/g)) {
      for (const pair of merge[1]!.matchAll(
        new RegExp(String.raw`(\w+):\s*${literal}`, "g"),
      )) {
        found.set(pair[1]!, pair[2]!);
      }
    }
    for (const match of body.matchAll(
      new RegExp(String.raw`\b\w+\.(\w+)\s*\?\?\s*${literal}`, "g"),
    )) {
      if (!found.has(match[1]!)) found.set(match[1]!, match[2]!);
    }
    return found;
  }

  // ── The parts ────────────────────────────────────────────────────────────
  const isPart = (name: string) => /^[A-Z]/.test(name) && !name.endsWith("Context");
  const names = [...new Set(exported)];

  function describe(name: string, trail: string[] = []): PartDoc {
    const found = values.get(name);
    if (!found) return { name, props: [] };
    const { node, statement, typed } = found;
    const { doc } = docBefore(code, statement.start);
    // `const DialogRootProvider = DialogPrimitive.RootProvider`
    if (node.type === "MemberExpression" && node.object.type === "Identifier") {
      const arkName = arkNames.get(node.object.name);
      return {
        name,
        doc,
        base: arkName
          ? { kind: "ark", name: `${arkName}.${node.property.name}` }
          : undefined,
        props: [],
      };
    }
    // `const SelectItemGroup = SelectGroup`
    if (node.type === "Identifier" && !trail.includes(node.name)) {
      const target = describe(node.name, [...trail, name]);
      return { ...target, name, doc: doc ?? target.doc };
    }
    const isFunction =
      node.type === "FunctionDeclaration" ||
      node.type === "ArrowFunctionExpression" ||
      node.type === "FunctionExpression";
    if (!isFunction) return { name, doc, props: [] };
    // The props are the parameter's type, or for `const X: Component<P>` are P.
    const parameter: Node | undefined = node.params[0];
    const { base, props } = read(
      parameter?.typeAnnotation?.typeAnnotation ??
        (typed?.type === "TSTypeReference" && text(typed.typeName).endsWith("Component")
          ? typed.typeArguments?.params[0]
          : undefined),
    );
    const defaults = defaultsIn(text(node));
    const byName = new Map<string, PartProp>();
    for (const prop of props) {
      // `class` and `children` are the wrapped element's; listing them on
      // every part would bury the props that are the part's own.
      if (prop.name === "class" || prop.name === "children") continue;
      byName.set(prop.name, {
        ...prop,
        // What the code does wins over what a comment says it does.
        default: defaults.get(prop.name) ?? prop.default,
      });
    }
    return { name, doc, base, props: [...byName.values()] };
  }

  return {
    doc: {
      parts: names.filter(isPart).map((name) => describe(name)),
      ark,
      also: names.filter((name) => !isPart(name)),
    },
    named: (name) =>
      types.has(name)
        ? read({
            type: "TSTypeReference",
            start: 0,
            end: 0,
            typeName: { type: "Identifier", name },
          })
        : undefined,
    declares: (name) => values.has(name),
  };
}

/**
 * Everything a component's folder exports: `<name>.tsx` first, then any other
 * source file beside it (Toast is a `toaster.tsx` and a `toast.ts`).
 */
export function componentDoc(folder: string, name: string): ComponentDoc {
  const result: ComponentDoc = { files: [], parts: [], ark: [], also: [] };
  if (!existsSync(folder)) return result;
  const main = `${name}.tsx`;
  const files = readdirSync(folder)
    .filter((file) => /\.tsx?$/.test(file) && !/^index\.|\.test\.|\.d\.ts$/.test(file))
    .sort((a, b) => Number(b === main) - Number(a === main) || a.localeCompare(b));
  for (const file of files) {
    const doc = analyse(join(folder, file))?.doc;
    if (!doc || doc.parts.length + doc.also.length === 0) continue;
    result.files.push(file);
    result.parts.push(...doc.parts);
    result.also.push(...doc.also);
    for (const entry of doc.ark) {
      if (!result.ark.some((seen) => seen.slug === entry.slug)) result.ark.push(entry);
    }
  }
  return result;
}
