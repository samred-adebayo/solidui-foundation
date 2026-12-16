/**
 * "On This Page".
 *
 * Headings come from virtual:docs-index — parsed off disk at build time — not
 * from querying the DOM after render. Reading the DOM would work, but it means
 * the list can only appear after the page mounts, and it would race the lazy
 * MDX chunk. The ids are produced with the same github-slugger rehype-slug
 * uses, so the anchors match.
 */
import { For, Show } from "solid-js";
import type { DocsHeading } from "virtual:docs-index";

export function OnThisPage(props: { headings: DocsHeading[] }) {
  return (
    <nav
      class="hidden border-l border-dashed border-border py-10 pr-4 pl-6 xl:block"
      aria-label="On this page"
    >
      <Show when={props.headings.length > 0}>
        <div class="sticky top-(--docs-sticky-top) max-h-[calc(100vh-6rem)] overflow-y-auto">
          <p class="mb-2 text-sm font-medium text-foreground">On this page</p>
          <ul class="space-y-0.5 text-sm">
            <For each={props.headings}>
              {(h) => (
                <li>
                  <a
                    href={`#${h.id}`}
                    class="block py-0.5 text-pretty text-muted-foreground transition-colors hover:text-foreground"
                    classList={{ "pl-3": h.depth === 3 }}
                  >
                    {h.text}
                  </a>
                </li>
              )}
            </For>
          </ul>
        </div>
      </Show>
    </nav>
  );
}
