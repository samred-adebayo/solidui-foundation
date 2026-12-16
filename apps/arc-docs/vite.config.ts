import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/solid-start/plugin/vite";
import solid from "vite-plugin-solid";
import { defineConfig, lazyPlugins } from "vite-plus";

import { highlightCode, shikiRaw } from "../../packages/site/src/vite/highlight.ts";
import { siteSearch } from "../../packages/site/src/vite/search.ts";
import { exampleCode } from "./plugins/example-code.ts";

const here = (path: string) => fileURLToPath(new URL(path, import.meta.url));
const ui = here("../../packages/ui/src");
const effects = here("../../packages/effects/src");

// Component pages moved from /previews to /components. Nothing links to the
// old addresses any more, so the crawl would never find them: list them, and
// src/routes/previews/$.tsx builds each as a page that forwards.
const registry = JSON.parse(
  readFileSync(here("../../packages/ui/registry.json"), "utf8"),
) as {
  items: { name: string; type: string }[];
};
const formExamples = [
  "basic",
  "validation-timing",
  "custom-controls",
  "select",
  "date-picker",
  "tags-input",
  "array-fields",
  "async-validation",
  "slider",
  "file-upload",
];
const movedPages = [
  "/previews",
  ...registry.items
    .filter((item) => item.type === "registry:ui")
    .map((item) => `/previews/${item.name}`),
  "/previews/forms",
  ...formExamples.map((name) => `/previews/forms/${name}`),
].map((path) => ({ path }));

export default defineConfig({
  plugins: lazyPlugins(() => [
    // Before everything else: it reads the pages as they are written.
    exampleCode({
      routes: here("./src/routes/components"),
      components: `${ui}/components/ui`,
      registry: here("./public/r"),
    }),
    // After exampleCode, whose `code` attributes it highlights along with the
    // guides' snippets.
    highlightCode({
      include: [here("./src")],
      components: ["Example", "Code", "CodeBlock"],
    }),
    shikiRaw(),
    siteSearch(here("../..")),
    tailwindcss(),
    tanstackStart({
      pages: movedPages,
      // Every page is static, so the build writes HTML for each one and the
      // site deploys as plain files (dist/client). Routes are discovered from
      // the route tree, and links found in the rendered HTML are followed too,
      // so a link to a page that doesn't exist fails the build.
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
    // The packages import each other through the shadcn registry form
    // (`@/components/ui/…`, `@/components/effects/…`, `@/lib/utils`), so those
    // prefixes map into the packages; every other `@/` import is this app's
    // own src.
    alias: [
      { find: /^@\/components\/ui\//, replacement: `${ui}/components/ui/` },
      {
        find: /^@\/components\/effects\//,
        replacement: `${effects}/components/effects/`,
      },
      { find: /^@\/lib\/utils$/, replacement: `${ui}/lib/utils.ts` },
      {
        find: /^@\//,
        replacement: `${here("./src")}/`,
      },
    ],
  },
  build: {
    target: "esnext",
  },
  server: {
    port: 9500,
  },
});
