/**
 * Docs navigation.
 *
 * Driven by the same registry the routes use, so a new .mdx file appears here
 * without an edit. Order and grouping come from each page's frontmatter
 * (`order`, `group`) — see src/plugins/docs-index.ts.
 *
 * From 768px it is a column that stays in view. Below that there is no room
 * for a column, so the same list sits behind a "Menu" disclosure at the top of
 * the page.
 */
import { Link } from "@tanstack/solid-router";
import ChevronDown from "lucide-solid/icons/chevron-down";
import { For, Show } from "solid-js";

import { docsSections } from "./docs-pages";

function Sections(props: { onNavigate?: () => void }) {
  const sections = docsSections();
  return (
    <div class="space-y-6">
      <For each={sections}>
        {(section) => (
          <div>
            <Show when={section.group}>
              {(group) => (
                <p class="mb-2 text-sm font-medium text-foreground">{group()}</p>
              )}
            </Show>
            <ul class="space-y-0.5 border-l border-border text-sm">
              <For each={section.pages}>
                {(page) => (
                  <li>
                    <Link
                      to="/docs/$"
                      params={{ _splat: page.slug }}
                      onClick={() => props.onNavigate?.()}
                      class="-ml-px block border-l border-transparent py-1 pl-3 text-muted-foreground transition-colors hover:text-foreground aria-[current=page]:border-foreground aria-[current=page]:font-medium aria-[current=page]:text-foreground"
                    >
                      {page.title}
                    </Link>
                  </li>
                )}
              </For>
            </ul>
          </div>
        )}
      </For>
    </div>
  );
}

export function DocsSidebar() {
  return (
    <nav
      class="hidden border-r border-dashed border-border py-10 pr-4 pl-4 sm:pl-6 md:block"
      aria-label="Docs"
    >
      <div class="sticky top-(--docs-sticky-top) max-h-[calc(100vh-6rem)] overflow-y-auto">
        <Sections />
      </div>
    </nav>
  );
}

/** The same list for a phone, folded away until asked for. */
export function DocsMenu(props: { current?: string }) {
  let details: HTMLDetailsElement | undefined;
  return (
    <details
      ref={details}
      class="group border-b border-dashed border-border md:hidden"
      aria-label="Docs"
    >
      <summary class="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-sm sm:px-6 [&::-webkit-details-marker]:hidden">
        <span class="min-w-0 truncate">
          <span class="text-muted-foreground">Docs</span>
          <Show when={props.current}>
            <span class="mx-2 text-muted-foreground">/</span>
            <span class="font-medium">{props.current}</span>
          </Show>
        </span>
        <span class="flex shrink-0 items-center gap-1 text-muted-foreground">
          Menu
          <ChevronDown class="size-4 transition-transform group-open:rotate-180" />
        </span>
      </summary>
      <nav
        class="border-t border-dashed border-border px-4 py-5 sm:px-6"
        aria-label="Docs"
      >
        <Sections onNavigate={() => details?.removeAttribute("open")} />
      </nav>
    </details>
  );
}
