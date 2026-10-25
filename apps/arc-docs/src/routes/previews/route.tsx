import { createFileRoute, Link, Outlet } from "@tanstack/solid-router";
import { For } from "solid-js";

import { catalogByCategory, previewPath } from "@/docs/registry";
import { SiteHeader } from "@/docs/site";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/previews")({
  component: PreviewsLayout,
});

function PreviewsLayout() {
  return (
    <div class="min-h-screen">
      <SiteHeader />
      <div class="flex">
        <aside class="sticky top-14 hidden h-[calc(100vh-3.5rem)] w-52 shrink-0 flex-col gap-0.5 overflow-y-auto border-r border-border p-4 md:flex">
          <Link
            to="/previews"
            class="mb-2 rounded-md px-3 py-1.5 text-sm font-medium hover:bg-muted"
            activeOptions={{ exact: true }}
          >
            Components
          </Link>
          <For each={catalogByCategory}>
            {(group) => (
              <div class="mb-3 flex flex-col gap-0.5">
                <p class="px-3 pb-1 text-xs text-muted-foreground">{group.label}</p>
                <For each={group.items}>
                  {(item) => (
                    <SidebarLink to={previewPath(item.name)} label={item.title} />
                  )}
                </For>
              </div>
            )}
          </For>
          <div class="mb-3 flex flex-col gap-0.5">
            <p class="px-3 pb-1 text-xs text-muted-foreground">Examples</p>
            <SidebarLink to="/previews/forms" label="Forms" />
          </div>
        </aside>
        <div class="min-w-0 flex-1">
          {/* Small screens: the sidebar collapses to a scrolling row. */}
          <nav
            class="flex gap-1 overflow-x-auto border-b border-border px-4 py-2 md:hidden"
            aria-label="Components"
          >
            <For each={catalogByCategory.flatMap((g) => g.items)}>
              {(item) => (
                <Link
                  to={previewPath(item.name)}
                  class="shrink-0 rounded-md px-2.5 py-1 text-sm whitespace-nowrap text-muted-foreground"
                  activeProps={{
                    class: "bg-muted text-foreground font-medium",
                  }}
                >
                  {item.title}
                </Link>
              )}
            </For>
          </nav>
          <Outlet />
        </div>
      </div>
    </div>
  );
}

function SidebarLink(props: { to: string; label: string }) {
  return (
    <Link
      to={props.to}
      class={cn("rounded-md px-3 py-1.5 text-sm transition-colors hover:bg-muted")}
      activeProps={{ class: "bg-muted font-medium" }}
    >
      {props.label}
    </Link>
  );
}
