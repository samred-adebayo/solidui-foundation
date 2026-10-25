import { resolve } from "node:path";

import tailwindcss from "@tailwindcss/vite";
import { tanstackRouter } from "@tanstack/router-plugin/vite";
import devtools from "solid-devtools/vite";
import solid from "vite-plugin-solid";
import { defineConfig, lazyPlugins } from "vite-plus";

import { docsIndex } from "./src/plugins/docs-index.ts";
import { mdxPlugin } from "./src/plugins/mdx.ts";
import { shikiRaw } from "./src/plugins/shiki.ts";

const ui = resolve(import.meta.dirname, "../../packages/ui/src");

// `command` is "serve" during `vp dev` and "build" during `vp build`.
// Code-splitting routes breaks solid HMR (each route becomes a ?tsr-split
// chunk that isn't a refresh boundary), so we only enable it for builds.
//
// Under `vp test` (mode "test") the router plugin and devtools stay out: the
// router plugin regenerates routeTree.gen.ts and devtools inject a client
// runtime, neither of which belongs in a test run. The docs tests compile the
// same .mdx the app does, through the same plugin definition — see
// src/plugins/mdx.ts for why that sharing matters.
export default defineConfig(({ command, mode }) => {
  const isTest = mode === "test";
  return {
    plugins: lazyPlugins(() => [
      ...(isTest ? [] : [devtools(), tailwindcss()]),
      docsIndex(resolve(import.meta.dirname, "src/content/docs")),
      ...(isTest
        ? []
        : [tanstackRouter({ target: "solid", autoCodeSplitting: command === "build" })]),
      shikiRaw(),
      mdxPlugin(),
      solid({ extensions: [".mdx"] }),
    ]),
    resolve: {
      // Without these, solid-js resolves to its server build under Vitest and
      // reactivity silently no-ops.
      ...(isTest ? { conditions: ["development", "browser"] } : {}),
      // @solidui/ui components import each other through the shadcn registry
      // form (`@/components/ui/…`, `@/lib/utils`); map both into the package.
      // App code uses `~/`.
      alias: [
        { find: /^~\//, replacement: `${resolve(import.meta.dirname, "src")}/` },
        { find: /^@\/components\/ui\//, replacement: `${ui}/components/ui/` },
        { find: /^@\/lib\/utils$/, replacement: `${ui}/lib/utils.ts` },
      ],
    },
    build: {
      target: "esnext",
    },
    server: {
      // 9500 is arc-docs; 9501 keeps both runnable side by side.
      port: 9501,
    },
    test: {
      environment: "jsdom",
      include: ["src/**/*.{test,spec}.{ts,tsx}"],
      setupFiles: ["./vitest.setup.ts"],
      // Transforming Ark/Zag on every run dominates the runtime otherwise.
      fsModuleCache: true,
    },
  };
});
