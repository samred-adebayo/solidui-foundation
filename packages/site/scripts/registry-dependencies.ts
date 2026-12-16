/**
 * The npm dependencies a registry item names, for the three registry build
 * scripts (packages/ui, packages/charts, apps/blocks).
 *
 * An item's `dependencies` are handed to the reader's package manager as they
 * are written: `lucide-solid`, or `lucide-solid@^1.17.0`. This workspace keeps
 * its versions in the pnpm catalog, so a package.json here says `catalog:`,
 * which means something only inside this repository. A script that copies a
 * version out of a package.json has to resolve it first (`resolveRange`), and
 * every script checks what it is about to write (`assertInstallable`), because
 * a registry that ships `lucide-solid@catalog:` builds, deploys and looks fine
 * until someone runs the install command.
 */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const WORKSPACE_FILE = resolve(import.meta.dirname, "../../../pnpm-workspace.yaml");

export type Catalogs = {
  /** The top-level `catalog:`, which `catalog:` and `catalog:default` refer to. */
  default: Record<string, string>;
  /** The entries of `catalogs:`, which `catalog:<name>` refers to. */
  named: Record<string, Record<string, string>>;
};

const unquote = (value: string) => value.replace(/^(["'])(.*)\1$/, "$2");

/**
 * Reads the catalogs out of pnpm-workspace.yaml. Not a YAML parser: it knows
 * the two shapes pnpm defines, `catalog:` with `package: range` lines under it
 * and `catalogs:` with named groups of the same, and nothing else.
 */
export function parseCatalogs(yaml: string): Catalogs {
  const catalogs: Catalogs = { default: {}, named: {} };
  let section: "catalog" | "catalogs" | undefined;
  let group: Record<string, string> | undefined;
  let groupIndent = 0;

  for (const raw of yaml.split("\n")) {
    const line = raw.replace(/\s+#.*$/, "").trimEnd();
    if (line.trim() === "" || line.trim().startsWith("#")) continue;
    const indent = line.length - line.trimStart().length;

    if (indent === 0) {
      const key = line.replace(/:.*$/, "");
      section = key === "catalog" || key === "catalogs" ? key : undefined;
      group = undefined;
      continue;
    }
    if (!section) continue;

    const entry = /^(?:"([^"]+)"|'([^']+)'|([^:]+?))\s*:(?:\s+(.*))?$/.exec(line.trim());
    if (!entry) throw new Error(`pnpm-workspace.yaml: cannot read "${raw}"`);
    const key = entry[1] ?? entry[2] ?? entry[3]!;
    const value = entry[4] === undefined ? undefined : unquote(entry[4].trim());

    if (section === "catalog") {
      if (!value) throw new Error(`pnpm-workspace.yaml: "${key}" has no version`);
      catalogs.default[key] = value;
    } else if (value === undefined && (!group || indent <= groupIndent)) {
      // `catalogs:` → a group's name on its own line.
      group = catalogs.named[key] = {};
      groupIndent = indent;
    } else {
      if (!group || !value) throw new Error(`pnpm-workspace.yaml: cannot read "${raw}"`);
      group[key] = value;
    }
  }
  return catalogs;
}

let workspaceCatalogs: Catalogs | undefined;

/** The catalogs of this workspace, read once. */
export function readCatalogs(): Catalogs {
  return (workspaceCatalogs ??= parseCatalogs(readFileSync(WORKSPACE_FILE, "utf8")));
}

/**
 * The version range to publish for a package, given what a package.json says.
 * `catalog:` and `catalog:<name>` become the range the catalog holds; a range
 * that is already one comes back as it is. Throws when the catalog has no such
 * entry, and for `workspace:` and other local protocols, which no registry can
 * serve.
 */
export function resolveRange(
  name: string,
  range: string,
  catalogs: Catalogs = readCatalogs(),
): string {
  if (range.startsWith("catalog:")) {
    const catalog = range.slice("catalog:".length) || "default";
    const entries = catalog === "default" ? catalogs.default : catalogs.named[catalog];
    if (!entries) {
      throw new Error(
        `${name}: "${range}" names a catalog that pnpm-workspace.yaml does not define`,
      );
    }
    const resolved = entries[name];
    if (!resolved) {
      throw new Error(`${name}: "${range}", but that catalog has no entry for it`);
    }
    // A catalog entry may be an alias (`npm:other@1`), never another catalog.
    return resolveRange(name, resolved, { default: {}, named: {} });
  }
  const problem = notInstallable(range);
  if (problem) throw new Error(`${name}: "${range}" ${problem}`);
  return range;
}

/** Why a version cannot be installed from npm, or undefined when it can. */
function notInstallable(version: string): string | undefined {
  if (version.trim() === "") return "is an empty version";
  const protocol = /^(catalog|workspace|link|file|portal):/.exec(version)?.[1];
  if (protocol) return `uses "${protocol}:", which only resolves inside this repository`;
  return undefined;
}

/** `lucide-solid@^1` → name and version; `@ark-ui/solid` → name, no version. */
export function splitDependency(dependency: string): { name: string; version?: string } {
  const at = dependency.lastIndexOf("@");
  if (at <= 0) return { name: dependency };
  return { name: dependency.slice(0, at), version: dependency.slice(at + 1) };
}

type Item = { name: string; dependencies?: string[]; devDependencies?: string[] };

/**
 * Throws unless every npm dependency of every item is something a package
 * manager outside this repository can install: a bare name, or a name with a
 * real range. Each registry script calls this on the items it is about to
 * write, so a bad one fails the build instead of the reader's install.
 */
export function assertInstallable(registry: string, items: Item[]): void {
  const problems: string[] = [];
  for (const item of items) {
    for (const dependency of [
      ...(item.dependencies ?? []),
      ...(item.devDependencies ?? []),
    ]) {
      const { name, version } = splitDependency(dependency);
      const problem =
        name.trim() === ""
          ? "has no package name"
          : version === undefined
            ? undefined
            : notInstallable(version);
      if (problem) problems.push(`  ${item.name}: "${dependency}" ${problem}`);
    }
  }
  if (problems.length) {
    throw new Error(
      `${registry} registry: ${problems.length} ${problems.length === 1 ? "dependency" : "dependencies"} cannot be installed from npm\n${problems.join("\n")}`,
    );
  }
}
