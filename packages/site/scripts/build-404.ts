/**
 * Writes dist/client/404.html for the app it is run in, after `vp build`.
 *
 *   node ../../packages/site/scripts/build-404.ts     # from an app's folder
 *
 * Cloudflare Pages answers a path that is not a file with the nearest
 * `404.html` and status 404. A site with no top-level `404.html` is taken for
 * a single-page app instead, and every unknown path gets `index.html` with
 * status 200. That includes a registry item that does not exist: the shadcn
 * CLI asks for `/r/<name>.json`, is handed a web page marked as a success, and
 * fails on parsing it rather than saying the item was not found.
 *
 * The prerender step cannot write this page, because it only keeps pages that
 * answer 200. So this asks the built server for an address no route matches,
 * the same way the prerender asks for the others, and keeps what the root
 * route's notFoundComponent renders. Opened at any unknown address, the page
 * hydrates into the same component, since the router finds no match there
 * either.
 */
import { existsSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

/** No app has a route this deep under a name like this, at any level. */
const UNMATCHED = "/404/not-found";

const dist = resolve(process.cwd(), "dist");
const entry = resolve(dist, "server/server.js");
if (!existsSync(entry)) {
  throw new Error(
    `${entry} is missing: run this after \`vp build\`, from the app's folder`,
  );
}

// The server reads this once, when it is imported. The prerendered pages were
// rendered with it set.
process.env.TSS_PRERENDERING = "true";

const server = (await import(pathToFileURL(entry).href)) as {
  default: { fetch: (request: Request) => Promise<Response> };
};
const response = await server.default.fetch(new Request(`http://localhost${UNMATCHED}`));
const html = await response.text();

if (response.status !== 404) {
  throw new Error(
    `${UNMATCHED} answered ${response.status}, not 404: a route matches it, so this is not the not-found page`,
  );
}
if (!(response.headers.get("content-type") ?? "").includes("html")) {
  throw new Error(`${UNMATCHED} did not answer with a page`);
}
// The marker the root route's errorComponent renders: see vite.config.ts.
if (html.includes("data-route-error")) {
  throw new Error("The not-found page rendered the route error component");
}

writeFileSync(resolve(dist, "client/404.html"), html);
console.log(`404: wrote dist/client/404.html (${html.length} bytes)`);
