import { createFileRoute, Link, Outlet } from "@tanstack/solid-router";
import { For } from "solid-js";

import { docsNav } from "@/docs/prose";
import { SiteHeader } from "@/docs/site";

export const Route = createFileRoute("/docs")({
  component: DocsLayout,
});

function DocsLayout() {
  return (
    <div class="min-h-screen">
      <SiteHeader />
      <div class="flex">
        <aside class="sticky top-14 hidden h-[calc(100vh-3.5rem)] w-56 shrink-0 flex-col gap-0.5 overflow-y-auto border-r border-border p-4 md:flex">
          <p class="px-3 pb-1 text-xs text-muted-foreground">Getting started</p>
          <For each={docsNav}>
            {(item) => (
              <Link
                to={item.to}
                class="rounded-md px-3 py-1.5 text-sm transition-colors hover:bg-muted"
                activeOptions={{ exact: true }}
                activeProps={{ class: "bg-muted font-medium" }}
              >
                {item.title}
              </Link>
            )}
          </For>
          <p class="mt-4 px-3 pb-1 text-xs text-muted-foreground">Reference</p>
          <Link
            to="/previews"
            class="rounded-md px-3 py-1.5 text-sm transition-colors hover:bg-muted"
          >
            Components
          </Link>
        </aside>
        <main class="min-w-0 flex-1">
          {/* Small screens: the sidebar collapses to a row of links. */}
          <nav class="flex gap-1 overflow-x-auto border-b border-border px-4 py-2 md:hidden">
            <For each={docsNav}>
              {(item) => (
                <Link
                  to={item.to}
                  class="shrink-0 rounded-md px-2.5 py-1 text-sm text-muted-foreground"
                  activeOptions={{ exact: true }}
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
        </main>
      </div>
    </div>
  );
}
