import { fileURLToPath } from "node:url";

import tailwindcss from "@tailwindcss/vite";
import { tanstackRouter } from "@tanstack/router-plugin/vite";
import devtools from "solid-devtools/vite";
import solid from "vite-plugin-solid";
import { defineConfig, lazyPlugins } from "vite-plus";

const ui = fileURLToPath(new URL("../../packages/ui/src", import.meta.url));

// `command` is "serve" during `vp dev` and "build" during `vp build`.
// Code-splitting routes breaks solid HMR (each route becomes a ?tsr-split
// chunk that isn't a refresh boundary), so we only enable it for builds.
export default defineConfig(({ command }) => ({
  plugins: lazyPlugins(() => [
    devtools(),
    tailwindcss(),
    tanstackRouter({
      target: "solid",
      autoCodeSplitting: command === "build",
    }),
    solid(),
  ]),
  resolve: {
    // @solidui/ui components import each other through the shadcn registry
    // form (`@/components/ui/…`, `@/lib/utils`), so those two prefixes map into
    // the package; every other `@/` import is this app's own src.
    alias: [
      { find: /^@\/components\/ui\//, replacement: `${ui}/components/ui/` },
      { find: /^@\/lib\/utils$/, replacement: `${ui}/lib/utils.ts` },
      {
        find: /^@\//,
        replacement: `${fileURLToPath(new URL("./src", import.meta.url))}/`,
      },
    ],
  },
  build: {
    target: "esnext",
  },
  server: {
    port: 9500,
  },
}));
