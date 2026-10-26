/**
 * Navbar 01 — a sticky, translucent top bar: logo, links with a "Product"
 * dropdown, and two calls to action. Below the md breakpoint the links and
 * actions move into a sheet that slides in from the right, opened by a menu
 * button.
 *
 * The dropdown and the sheet are Solid Arc components, so keyboard, focus and
 * dismissal are handled. Everything under the bar in this block is a stand-in
 * page so the preview has something to scroll over; delete PagePlaceholder
 * when you use it. Placeholder links for a made-up product.
 */
import ChartNoAxesColumn from "lucide-solid/icons/chart-no-axes-column";
import ChevronDown from "lucide-solid/icons/chevron-down";
import Menu from "lucide-solid/icons/menu";
import Plug from "lucide-solid/icons/plug";
import Workflow from "lucide-solid/icons/workflow";
import { For } from "solid-js";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const PRODUCT = [
  {
    label: "Analytics",
    description: "Dashboards that update live",
    icon: ChartNoAxesColumn,
  },
  { label: "Automations", description: "Jobs triggered by any event", icon: Workflow },
  { label: "Integrations", description: "80 tools, one click each", icon: Plug },
];

const LINKS = ["Pricing", "Customers", "Docs", "Changelog"];

function Logo() {
  return (
    <a
      href="#top"
      class="flex items-center gap-2 font-semibold tracking-tight text-foreground"
    >
      <svg
        viewBox="0 0 24 24"
        class="size-6 text-brand"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M12 2 22 7v10l-10 5L2 17V7Z" opacity="0.25" />
        <path d="M12 2 22 7l-10 5L2 7Z" />
      </svg>
      Relay
    </a>
  );
}

function PagePlaceholder() {
  return (
    <div class="mx-auto max-w-6xl px-6 py-20" aria-hidden="true">
      <div class="h-10 w-2/3 max-w-xl rounded-lg bg-muted" />
      <div class="mt-4 h-4 w-1/2 max-w-md rounded bg-muted/70" />
      <div class="mt-2 h-4 w-2/5 max-w-sm rounded bg-muted/70" />
      <div class="mt-12 grid gap-4 sm:grid-cols-3">
        <div class="h-40 rounded-2xl bg-muted/50" />
        <div class="h-40 rounded-2xl bg-muted/50" />
        <div class="h-40 rounded-2xl bg-muted/50" />
      </div>
    </div>
  );
}

export function Navbar01() {
  return (
    <div class="min-h-[480px] bg-background">
      <header class="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
        <div class="mx-auto flex h-16 max-w-6xl items-center gap-8 px-6">
          <Logo />

          <nav class="hidden items-center gap-1 md:flex" aria-label="Main">
            <DropdownMenu>
              <DropdownMenuTrigger
                asChild={(p) => (
                  <Button variant="ghost" size="sm" class="text-sm" {...p()}>
                    Product
                    <ChevronDown class="size-3.5 opacity-60" />
                  </Button>
                )}
              />
              <DropdownMenuContent class="w-72 p-1.5">
                <For each={PRODUCT}>
                  {(item) => (
                    <DropdownMenuItem value={item.label} class="items-start gap-3 py-2">
                      <span class="grid size-8 shrink-0 place-items-center rounded-md bg-brand/10 text-brand">
                        <item.icon class="size-4" />
                      </span>
                      <span>
                        <span class="block text-sm font-medium text-foreground">
                          {item.label}
                        </span>
                        <span class="block text-xs text-muted-foreground">
                          {item.description}
                        </span>
                      </span>
                    </DropdownMenuItem>
                  )}
                </For>
              </DropdownMenuContent>
            </DropdownMenu>
            <For each={LINKS}>
              {(link) => (
                <Button
                  variant="ghost"
                  size="sm"
                  class="text-sm"
                  asChild={(p) => <a href={`#${link.toLowerCase()}`} {...p()} />}
                >
                  {link}
                </Button>
              )}
            </For>
          </nav>

          <div class="ml-auto hidden items-center gap-2 md:flex">
            <Button
              variant="ghost"
              size="sm"
              asChild={(p) => <a href="#sign-in" {...p()} />}
            >
              Sign in
            </Button>
            <Button
              variant="brand"
              size="sm"
              asChild={(p) => <a href="#start" {...p()} />}
            >
              Get started
            </Button>
          </div>

          <Sheet>
            <SheetTrigger
              asChild={(p) => (
                <Button
                  variant="ghost"
                  size="icon-sm"
                  class="ml-auto md:hidden"
                  aria-label="Open menu"
                  {...p()}
                >
                  <Menu />
                </Button>
              )}
            />
            <SheetContent side="right" class="w-[85vw] max-w-sm">
              <SheetHeader>
                <SheetTitle>
                  <Logo />
                </SheetTitle>
              </SheetHeader>
              <nav class="flex-1 overflow-auto px-4" aria-label="Mobile">
                <p class="px-2 pt-2 pb-1 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                  Product
                </p>
                <For each={PRODUCT}>
                  {(item) => (
                    <a
                      href={`#${item.label.toLowerCase()}`}
                      class="flex items-center gap-3 rounded-md px-2 py-2 text-sm text-foreground hover:bg-muted"
                    >
                      <item.icon class="size-4 text-brand" />
                      {item.label}
                    </a>
                  )}
                </For>
                <div class="my-3 border-t border-border" />
                <For each={LINKS}>
                  {(link) => (
                    <a
                      href={`#${link.toLowerCase()}`}
                      class="block rounded-md px-2 py-2 text-sm text-foreground hover:bg-muted"
                    >
                      {link}
                    </a>
                  )}
                </For>
              </nav>
              <SheetFooter class="flex-col gap-2">
                <Button
                  variant="outline"
                  class="w-full"
                  asChild={(p) => <a href="#sign-in" {...p()} />}
                >
                  Sign in
                </Button>
                <Button
                  variant="brand"
                  class="w-full"
                  asChild={(p) => <a href="#start" {...p()} />}
                >
                  Get started
                </Button>
              </SheetFooter>
            </SheetContent>
          </Sheet>
        </div>
      </header>

      <PagePlaceholder />
    </div>
  );
}
