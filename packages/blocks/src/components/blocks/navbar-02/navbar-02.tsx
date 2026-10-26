/**
 * Navbar 02 — a quiet top bar for a "blueprint" page: it sits between the same
 * dashed rails as the sections below it (GuideRails), with the logo, four
 * links, a sign-in link and one accent call to action. Below md the links and
 * actions move into a sheet from the right.
 *
 * Use Navbar02 in your layout; Navbar02Preview only gives the catalog preview
 * a railed page to sit over. Placeholder links for a made-up product, Keystone.
 */
import Menu from "lucide-solid/icons/menu";
import { For } from "solid-js";

import { GuideRails } from "@/components/effects/guide-rails";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const LINKS = ["Workbench", "Docs", "Changelog", "Pricing"];

/** Keystone's mark: the wedge at the top of an arch. */
export function KeystoneMark(props: { class?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      class={props.class ?? "size-5 text-brand"}
      aria-hidden="true"
    >
      <path
        d="M3 21v-6a9 9 0 0 1 18 0v6"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        opacity="0.35"
      />
      <path d="M9 3h6l-1.5 7h-3Z" fill="currentColor" />
    </svg>
  );
}

function Logo() {
  return (
    <a
      href="#top"
      class="flex items-center gap-2 font-semibold tracking-tight text-foreground"
    >
      <KeystoneMark />
      Keystone
    </a>
  );
}

export function Navbar02() {
  return (
    <header class="sticky top-0 z-40 bg-background/85 backdrop-blur-md">
      <GuideRails top={false} bottom>
        <div class="flex h-14 items-center gap-8 px-6">
          <Logo />
          <nav
            class="hidden items-center gap-6 text-sm text-muted-foreground md:flex"
            aria-label="Main"
          >
            <For each={LINKS}>
              {(link) => (
                <a
                  href={`#${link.toLowerCase()}`}
                  class="transition-colors hover:text-foreground"
                >
                  {link}
                </a>
              )}
            </For>
          </nav>
          <div class="ml-auto hidden items-center gap-4 md:flex">
            <a
              href="#sign-in"
              class="text-sm text-muted-foreground hover:text-foreground"
            >
              Sign in
            </a>
            <Button
              variant="brand"
              size="sm"
              asChild={(p) => <a href="#start" {...p()} />}
            >
              Open the workbench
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
                  Open the workbench
                </Button>
              </SheetFooter>
            </SheetContent>
          </Sheet>
        </div>
      </GuideRails>
    </header>
  );
}

/** The bar over a railed stand-in page, for the catalog preview. */
export function Navbar02Preview() {
  return (
    <div class="min-h-[480px] bg-background">
      <Navbar02 />
      <GuideRails top={false}>
        <div class="px-6 py-16" aria-hidden="true">
          <div class="h-9 w-1/2 rounded-lg bg-muted" />
          <div class="mt-4 h-4 w-1/3 rounded bg-muted/70" />
          <div class="mt-10 h-56 rounded-xl border border-dashed border-border bg-muted/30" />
        </div>
      </GuideRails>
    </div>
  );
}
