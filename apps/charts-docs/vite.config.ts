import { resolve } from "node:path";

import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/solid-start/plugin/vite";
import solid from "vite-plugin-solid";
import { defineConfig, lazyPlugins } from "vite-plus";

import { siteSearch } from "../../packages/site/src/vite/search.ts";
import { MOVED_PAGES } from "./src/lib/nav.ts";
import { docsIndex } from "./src/plugins/docs-index.ts";
import { exampleCode } from "./src/plugins/example-code.ts";
import { mdxPlugin } from "./src/plugins/mdx.ts";
import { shikiRaw } from "./src/plugins/shiki.ts";

const ui = resolve(import.meta.dirname, "../../packages/ui/src");
const effects = resolve(import.meta.dirname, "../../packages/effects/src");

// Under `vp test` (mode "test") Start and Tailwind stay out: Start generates
// routeTree.gen.ts and wires a server entry, neither of which belongs in a test
// run. The docs tests compile the same .mdx the app does, through the same
// plugin definition — see src/plugins/mdx.ts for why that sharing matters.
export default defineConfig(({ mode }) => {
  const isTest = mode === "test";
  return {
    plugins: lazyPlugins(() => [
      ...(isTest ? [] : [tailwindcss()]),
      docsIndex(resolve(import.meta.dirname, "src/content/docs")),
      ...(isTest
        ? []
        : [
            tanstackStart({
              // The old demo addresses. Nothing links to them any more, so the
              // crawl would never find them: list them, and src/routes/$moved.tsx
              // builds each as a page that forwards to the chart's docs page.
              pages: MOVED_PAGES.map((page) => ({ path: page.from })),
              // Every page is static, so the build writes HTML for each one
              // and the site deploys as plain files (dist/client). Links in the
              // rendered HTML are followed, so a dead link fails the build.
              prerender: {
                enabled: true,
                // `/docs/x.html`, not `/docs/x/index.html`. Cloudflare Pages
                // 308s a directory index to a trailing slash, and every
                // canonical URL and sitemap entry here is slash-free.
                autoSubfolderIndex: false,
                crawlLinks: true,
                failOnError: true,
                // A route that throws while rendering still comes back 200,
                // with the root errorComponent in it, so failOnError never sees
                // it. Fail on the marker that component renders instead.
                onSuccess: ({ page, html }) => {
                  if (html.includes("data-route-error")) {
                    throw new Error(
                      `Prerendering ${page.path} rendered the route error component`,
                    );
                  }
                },
              },
            }),
          ]),
      shikiRaw(),
      siteSearch(resolve(import.meta.dirname, "../..")),
      exampleCode(resolve(import.meta.dirname, "src/content/docs/_examples")),
      mdxPlugin(),
      // Must come after tanstackStart.
      solid({ extensions: [".mdx"], ssr: !isTest }),
    ]),
    resolve: {
      // Without these, solid-js resolves to its server build under Vitest and
      // reactivity silently no-ops.
      ...(isTest ? { conditions: ["development", "browser"] } : {}),
      // @solidui/ui and @solidui/effects components import each other through
      // the shadcn registry form (`@/components/ui/…`, `@/components/effects/…`,
      // `@/lib/utils`); map those into the packages. App code uses `~/`.
      alias: [
        { find: /^~\//, replacement: `${resolve(import.meta.dirname, "src")}/` },
        { find: /^@\/components\/ui\//, replacement: `${ui}/components/ui/` },
        {
          find: /^@\/components\/effects\//,
          replacement: `${effects}/components/effects/`,
        },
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
