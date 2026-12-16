/**
 * "On This Page".
 *
 * Headings come from virtual:docs-index — parsed off disk at build time — not
 * from querying the DOM after render. Reading the DOM would work, but it means
 * the list can only appear after the page mounts, and it would race the lazy
 * MDX chunk. The ids are produced with the same github-slugger rehype-slug
 * uses, so the anchors match.
 *
 * The list itself, and the marking of the section being read, is the one all
 * three sites share.
 */
import { OnThisPage as SectionList } from "@solidui/site/on-this-page";
import { Show } from "solid-js";
import type { DocsHeading } from "virtual:docs-index";

export function OnThisPage(props: { headings: DocsHeading[] }) {
  return (
    <div class="hidden border-l border-dashed border-border py-10 pr-4 pl-6 xl:block">
      <Show when={props.headings.length > 0}>
        <SectionList
          class="sticky top-(--docs-sticky-top) max-h-[calc(100vh-6rem)] overflow-y-auto"
          sections={props.headings.map((heading) => ({
            id: heading.id,
            title: heading.text,
            depth: heading.depth === 3 ? 3 : 2,
          }))}
        />
      </Show>
    </div>
  );
}
