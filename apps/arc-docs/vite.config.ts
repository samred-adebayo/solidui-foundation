import { fileURLToPath } from "node:url";

import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/solid-start/plugin/vite";
import solid from "vite-plugin-solid";
import { defineConfig, lazyPlugins } from "vite-plus";

const ui = fileURLToPath(new URL("../../packages/ui/src", import.meta.url));
const effects = fileURLToPath(new URL("../../packages/effects/src", import.meta.url));

export default defineConfig({
  plugins: lazyPlugins(() => [
    tailwindcss(),
    tanstackStart({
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
});
