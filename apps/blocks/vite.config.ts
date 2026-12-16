import { resolve } from "node:path";

import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/solid-start/plugin/vite";
import solid from "vite-plugin-solid";
import { defineConfig, lazyPlugins } from "vite-plus";

import { highlightCode, shikiRaw } from "../../packages/site/src/vite/highlight.ts";
import { siteSearch } from "../../packages/site/src/vite/search.ts";
import { usage } from "./plugins/usage.ts";

const pkg = (name: string) => resolve(import.meta.dirname, "../../packages", name, "src");

export default defineConfig({
  plugins: lazyPlugins(() => [
    usage(resolve(import.meta.dirname, "../../packages")),
    highlightCode({
      include: [resolve(import.meta.dirname, "src")],
      components: ["CodeBlock"],
    }),
    shikiRaw(),
    siteSearch(resolve(import.meta.dirname, "../..")),
    tailwindcss(),
    tanstackStart({
      // Every page is static. The home page links to the three indexes, each
      // index links to its items' pages, and each block's or page's page links
      // to its bare /view page, so crawling from / reaches everything without
      // listing it here.
      prerender: {
        enabled: true,
        autoSubfolderIndex: true,
        crawlLinks: true,
        failOnError: true,
        // A route that throws while rendering still comes back 200, with the
        // root errorComponent in it, so failOnError never sees it. Fail on the
        // marker that component renders instead.
        onSuccess: ({ page, html }) => {
          if (html.includes("data-route-error")) {
            throw new Error(
              `Prerendering ${page.path} rendered the route error component`,
            );
          }
        },
      },
    }),
    // Must come after tanstackStart.
    solid({ ssr: true }),
  ]),
  resolve: {
    // The packages import each other in the shadcn registry form, which the CLI
    // rewrites on install; here those prefixes map back into the workspace.
    alias: [
      { find: /^~\//, replacement: `${resolve(import.meta.dirname, "src")}/` },
      {
        find: /^@\/components\/blocks\//,
        replacement: `${pkg("blocks")}/components/blocks/`,
      },
      {
        find: /^@\/components\/effects\//,
        replacement: `${pkg("effects")}/components/effects/`,
      },
      // The chart registry installs charts into components/solid-charts/.
      { find: /^@\/components\/solid-charts\//, replacement: `${pkg("charts")}/` },
      { find: /^@\/components\/ui\//, replacement: `${pkg("ui")}/components/ui/` },
      { find: /^@\/lib\/utils$/, replacement: `${pkg("ui")}/lib/utils.ts` },
    ],
  },
  build: {
    target: "esnext",
  },
  server: {
    // 9500 is arc-docs, 9501 charts-docs.
    port: 9502,
  },
});
