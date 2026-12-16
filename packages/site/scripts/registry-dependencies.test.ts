import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { describe, expect, it } from "vite-plus/test";

import {
  assertInstallable,
  parseCatalogs,
  readCatalogs,
  resolveRange,
  splitDependency,
} from "./registry-dependencies.ts";

/**
 * What these guard against cannot be seen from inside the repository: a
 * registry item whose dependency reads `lucide-solid@catalog:` builds, deploys
 * and renders its install command, and fails only at the reader's `npm
 * install`. Every package.json here says `catalog:`, so any script that copies
 * a version out of one is a line away from shipping it.
 */

const PACKAGES = resolve(import.meta.dirname, "../..");

describe("the workspace catalog", () => {
  it("is read from pnpm-workspace.yaml (or everything below is vacuous)", () => {
    expect(Object.keys(readCatalogs().default).length).toBeGreaterThan(10);
  });

  it("reads quoted names, aliases and named catalogs, and skips the rest", () => {
    const catalogs = parseCatalogs(
      [
        "packages:",
        "  - apps/*",
        "catalogMode: prefer",
        "catalog:",
        "  # a comment",
        '  "@types/node": ^26.6.5',
        "  vite: npm:@voidzero-dev/vite-plus-core@8.3.8001",
        "  echarts: '^6.1.0' # trailing comment",
        "catalogs:",
        "  solid2:",
        "    solid-js: ^2.0.0",
        "  legacy:",
        '    "@ark-ui/solid": ^4.0.0',
        "overrides:",
        '  vite@*: "catalog:"',
      ].join("\n"),
    );
    expect(catalogs.default).toEqual({
      "@types/node": "^26.6.5",
      vite: "npm:@voidzero-dev/vite-plus-core@8.3.8001",
      echarts: "^6.1.0",
    });
    expect(catalogs.named).toEqual({
      solid2: { "solid-js": "^2.0.0" },
      legacy: { "@ark-ui/solid": "^4.0.0" },
    });
  });

  it("resolves every catalog: version the registry packages declare", () => {
    // The packages whose imports end up as registry dependencies.
    for (const name of ["ui", "effects", "blocks", "charts"]) {
      const pkg = JSON.parse(
        readFileSync(resolve(PACKAGES, name, "package.json"), "utf8"),
      ) as Record<string, Record<string, string> | undefined>;
      const declared = { ...pkg.dependencies, ...pkg.peerDependencies };
      expect(Object.keys(declared).length).toBeGreaterThan(0);
      for (const [dep, range] of Object.entries(declared)) {
        expect(resolveRange(dep, range), `${name}: ${dep}`).toMatch(/^[\^~]?\d/);
      }
    }
  });
});

describe("resolveRange", () => {
  const catalogs = {
    default: { "lucide-solid": "^1.17.0" },
    named: { next: { "solid-js": "^2.0.0" } },
  };

  it("turns catalog references into the range the catalog holds", () => {
    expect(resolveRange("lucide-solid", "catalog:", catalogs)).toBe("^1.17.0");
    expect(resolveRange("lucide-solid", "catalog:default", catalogs)).toBe("^1.17.0");
    expect(resolveRange("solid-js", "catalog:next", catalogs)).toBe("^2.0.0");
  });

  it("leaves a real range alone", () => {
    expect(resolveRange("zod", "^4.4.3", catalogs)).toBe("^4.4.3");
  });

  it("fails clearly for a missing entry, an unknown catalog and a local protocol", () => {
    expect(() => resolveRange("clsx", "catalog:", catalogs)).toThrow(/no entry/);
    expect(() => resolveRange("clsx", "catalog:nope", catalogs)).toThrow(
      /does not define/,
    );
    expect(() => resolveRange("@solidui/ui", "workspace:*", catalogs)).toThrow(
      /workspace:/,
    );
    expect(() => resolveRange("clsx", "", catalogs)).toThrow(/empty/);
  });
});

describe("assertInstallable", () => {
  it("splits a dependency at the version, not at a scope", () => {
    expect(splitDependency("@ark-ui/solid")).toEqual({ name: "@ark-ui/solid" });
    expect(splitDependency("@ark-ui/solid@^5.37.0")).toEqual({
      name: "@ark-ui/solid",
      version: "^5.37.0",
    });
    expect(splitDependency("clsx@")).toEqual({ name: "clsx", version: "" });
  });

  it("passes bare names, ranges, tags and npm aliases", () => {
    expect(() =>
      assertInstallable("Test", [
        {
          name: "ok",
          dependencies: [
            "echarts",
            "@ark-ui/solid",
            "lucide-solid@^1.17.0",
            "zod@latest",
          ],
          devDependencies: ["vite@npm:@voidzero-dev/vite-plus-core@8.3.8001"],
        },
        { name: "none" },
      ]),
    ).not.toThrow();
  });

  it.each([
    ["lucide-solid@catalog:", /catalog:/],
    ["solid-js@catalog:next", /catalog:/],
    ["@solidui/ui@workspace:*", /workspace:/],
    ["clsx@", /empty version/],
    ["clsx@file:../clsx", /file:/],
    ["clsx@link:../clsx", /link:/],
  ])("rejects %s", (dependency, reason) => {
    expect(() =>
      assertInstallable("Test", [{ name: "hero-08", dependencies: [dependency] }]),
    ).toThrow(reason);
    expect(() =>
      assertInstallable("Test", [{ name: "hero-08", devDependencies: [dependency] }]),
    ).toThrow(/Test registry: 1 dependency .*\n {2}hero-08/);
  });

  it("names every bad dependency, not only the first", () => {
    expect(() =>
      assertInstallable("Test", [
        { name: "a", dependencies: ["x@catalog:", "fine"] },
        { name: "b", dependencies: ["y@workspace:^"] },
      ]),
    ).toThrow(/2 dependencies[\s\S]*a: "x@catalog:"[\s\S]*b: "y@workspace:\^"/);
  });
});
