import { Link, Outlet, createFileRoute } from "@tanstack/solid-router";

import { ThemeToggle } from "~/components/theme-toggle";
import { SITE_NAME } from "~/lib/site";

export const Route = createFileRoute("/_site")({
  component: SiteLayout,
});

function SiteLayout() {
  return (
    <div class="min-h-screen bg-background">
      <header class="sticky top-0 z-20 border-b border-border bg-background/80 backdrop-blur">
        <div class="mx-auto flex h-14 max-w-7xl items-center gap-6 px-6">
          <Link to="/" class="text-sm font-semibold tracking-tight text-foreground">
            {SITE_NAME}
          </Link>
          <nav class="flex items-center gap-4 text-sm text-muted-foreground">
            <Link
              to="/"
              class="hover:text-foreground"
              activeProps={{ class: "text-foreground" }}
            >
              Blocks
            </Link>
          </nav>
          <div class="ml-auto">
            <ThemeToggle />
          </div>
        </div>
      </header>
      <Outlet />
    </div>
  );
}
