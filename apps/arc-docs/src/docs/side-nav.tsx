/**
 * The one sidebar the guides and the component pages share: the guides, then
 * every component by category. `DocsShell` puts it beside the page on wide
 * screens and in a sheet, with a search box, on narrow ones.
 */
import { Link, useLocation } from "@tanstack/solid-router";
import PanelLeftIcon from "lucide-solid/icons/panel-left";
import SearchIcon from "lucide-solid/icons/search";
import { createMemo, createSignal, For, type JSX, onMount, Show } from "solid-js";

import { Button } from "@/components/ui/button/button";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group/input-group";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet/sheet";

import { catalogByCategory, componentPath } from "./registry";
import { SiteFooter, SiteHeader } from "./site";

export const guides: { to: string; title: string }[] = [
  { to: "/docs", title: "Introduction" },
  { to: "/docs/installation", title: "Installation" },
  { to: "/docs/theming", title: "Theming" },
  { to: "/docs/composition", title: "Composition" },
];

type NavGroup = { label: string; items: { to: string; title: string }[] };

const groups: NavGroup[] = [
  { label: "Guides", items: guides },
  {
    label: "Components",
    items: [{ to: "/components", title: "All components" }],
  },
  ...catalogByCategory.map((group) => ({
    label: group.label,
    items: group.items.map((item) => ({
      to: componentPath(item.name),
      title: item.title,
    })),
  })),
  { label: "Examples", items: [{ to: "/components/forms", title: "Forms" }] },
];

const everyPage = groups.flatMap((group) => group.items);

/** Pages that have pages under them: only an exact match marks them current. */
const exact = new Set(["/docs", "/components"]);

function SideNav(props: { search?: boolean }) {
  const [query, setQuery] = createSignal("");
  const shown = createMemo(() => {
    const q = query().trim().toLowerCase();
    if (!q) return groups;
    return groups
      .map((group) => ({
        ...group,
        items: group.items.filter((item) => item.title.toLowerCase().includes(q)),
      }))
      .filter((group) => group.items.length > 0);
  });

  return (
    <nav class="flex flex-col gap-5 p-4" aria-label="Guides and components">
      <Show when={props.search}>
        <InputGroup class="divide-x-0">
          <InputGroupAddon class="pr-0">
            <SearchIcon />
          </InputGroupAddon>
          <InputGroupInput
            type="search"
            placeholder="Find a page"
            aria-label="Find a page"
            value={query()}
            onInput={(e) => setQuery(e.currentTarget.value)}
          />
        </InputGroup>
      </Show>
      <For
        each={shown()}
        fallback={<p class="px-3 text-sm text-muted-foreground">No page by that name.</p>}
      >
        {(group) => (
          <div class="flex flex-col gap-0.5">
            <p class="px-3 pb-1 text-sm font-medium">{group.label}</p>
            <For each={group.items}>
              {(item) => (
                <Link
                  to={item.to}
                  activeOptions={{ exact: exact.has(item.to) }}
                  class="rounded-md px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground aria-[current=page]:bg-muted aria-[current=page]:font-medium aria-[current=page]:text-foreground"
                >
                  {item.title}
                </Link>
              )}
            </For>
          </div>
        )}
      </For>
    </nav>
  );
}

/** The page frame for the guides and the component pages. */
export function DocsShell(props: { children: JSX.Element }) {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = createSignal(false);
  let sidebar: HTMLElement | undefined;

  const current = () => {
    const path = location().pathname.replace(/\/$/, "") || "/";
    return (
      everyPage.find((page) => page.to === path) ??
      everyPage.find((page) => !exact.has(page.to) && path.startsWith(`${page.to}/`))
    );
  };

  // The list is longer than the window, so on a page far down it the current
  // link would start out of sight.
  // (Found by its address: the router marks the current link after mount.)
  const revealCurrent = () => {
    const page = current();
    const link = page && sidebar?.querySelector<HTMLElement>(`a[href="${page.to}"]`);
    if (sidebar && link && sidebar.scrollTop === 0) {
      sidebar.scrollTop = link.offsetTop - sidebar.clientHeight / 2;
    }
  };
  onMount(() => {
    // After the router has put scroll positions back, which resets this one.
    setTimeout(revealCurrent, 0);
    // The sidebar cannot scroll until the stylesheet has applied, which in
    // development is after mount.
    if (document.readyState !== "complete") {
      window.addEventListener("load", revealCurrent, { once: true });
    }
  });

  return (
    <div class="min-h-screen">
      <SiteHeader />

      <div class="sticky top-14 z-30 flex h-11 items-center gap-2 border-b border-dashed border-border bg-background/90 px-2 backdrop-blur-sm md:hidden">
        <Sheet open={menuOpen()} onOpenChange={(e) => setMenuOpen(e.open)}>
          <SheetTrigger
            asChild={(p) => (
              <Button variant="ghost" size="sm" {...p()}>
                <PanelLeftIcon />
                Pages
              </Button>
            )}
          />
          <SheetContent side="left" class="w-72">
            <SheetHeader>
              <SheetTitle>Pages</SheetTitle>
              <SheetDescription>Guides and components</SheetDescription>
            </SheetHeader>
            {/* A link closes the sheet: the router swaps the page under it
                without a reload, so nothing else would. */}
            {/* oxlint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions -- the links inside take the keys; this only hears their clicks */}
            <div
              class="overflow-auto"
              onClick={(e) => {
                if ((e.target as HTMLElement).closest("a")) setMenuOpen(false);
              }}
            >
              <SideNav search />
            </div>
          </SheetContent>
        </Sheet>
        <Show when={current()}>
          {(page) => <span class="truncate text-sm font-medium">{page().title}</span>}
        </Show>
      </div>

      <div class="flex">
        <aside
          ref={sidebar}
          class="sticky top-14 hidden h-[calc(100vh-3.5rem)] w-60 shrink-0 self-start overflow-y-auto border-r border-dashed border-border md:block"
        >
          <SideNav />
        </aside>
        <div class="min-w-0 flex-1">{props.children}</div>
      </div>
      <SiteFooter />
    </div>
  );
}
