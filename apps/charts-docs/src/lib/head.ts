/**
 * The <head> for a route, from the one route table in `./seo`.
 *
 * Every route's `head()` calls this with its own path, so the prerendered HTML
 * (what crawlers read) and the live document after a client-side navigation
 * (what the tab shows) come from the same strings. Start dedupes by `name` /
 * `property`, so these replace the root route's defaults rather than adding to
 * them.
 */
import { DOCS_PAGES } from "../components/docs/docs-pages";
import { documentTitle, routeFor, siteRoutes } from "./seo";
import { OG_IMAGE, OG_IMAGE_HEIGHT, OG_IMAGE_WIDTH, SITE_NAME, SITE_URL } from "./site";

const ROUTES = siteRoutes(DOCS_PAGES);

export function headFor(path: string) {
  const route = routeFor(ROUTES, path);
  const title = documentTitle(route);
  const url = SITE_URL + route.path;

  return {
    meta: [
      { title },
      { name: "description", content: route.description },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:title", content: title },
      { property: "og:description", content: route.description },
      { property: "og:url", content: url },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:width", content: String(OG_IMAGE_WIDTH) },
      { property: "og:image:height", content: String(OG_IMAGE_HEIGHT) },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: route.description },
      { name: "twitter:image", content: OG_IMAGE },
      // Only a decision gets a robots tag; "index, follow" is the default.
      ...(route.indexable ? [] : [{ name: "robots", content: "noindex, follow" }]),
    ],
    links: [{ rel: "canonical", href: url }],
  };
}
