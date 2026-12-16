/** The search index `vite/search.ts` builds; see there for what is in it. */
declare module "virtual:site-search" {
  export const ENTRIES: Array<{
    section: "components" | "charts" | "blocks";
    /** What it is, shown beside the title: Component, Guide, Chart, Block… */
    kind: string;
    title: string;
    summary: string;
    /** Its address on its own site, with an anchor for a part of a page. */
    path: string;
    /** Words to match that are not in the title or summary. */
    keywords?: string;
    /** Offered before anything is typed. */
    top?: boolean;
  }>;
}
