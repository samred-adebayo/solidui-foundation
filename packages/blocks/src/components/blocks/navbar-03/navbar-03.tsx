/**
 * Navbar 03 — a minimal, square-cornered bar for a developer tool: a prompt
 * mark and name, centred links, and one tactile brand-coloured call to action
 * (the Surface Button look). Below md the links move into a sheet from the
 * right.
 *
 * Use Navbar03 in your layout; Navbar03Preview only gives the catalog preview
 * a page to sit over. Placeholder links for a made-up product, Shellwork.
 */
import Menu from "lucide-solid/icons/menu";
import { For } from "solid-js";

import { surfaceButton } from "@/components/effects/surface-button";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const LINKS = ["Features", "Docs", "Integrations", "Changelog", "Blog"];

/** Shellwork's mark: a prompt in a square. */
export function ShellworkMark(props: { class?: string }) {
  return (
    <svg viewBox="0 0 24 24" class={props.class ?? "size-5"} aria-hidden="true">
      <rect x="2" y="3" width="20" height="18" rx="2" fill="currentColor" />
      <path
        d="m7 9 3 3-3 3M12 15h5"
        fill="none"
        stroke="var(--background)"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
}

function Logo() {
  return (
    <a
      href="#top"
      class="flex items-center gap-2 font-semibold tracking-tight text-foreground"
    >
      <ShellworkMark />
      Shellwork
    </a>
  );
}

export function Navbar03() {
  return (
    <header class="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
      <div class="mx-auto flex h-16 max-w-7xl items-center px-6">
        <Logo />
        <nav
          class="mx-auto hidden items-center gap-7 text-sm text-muted-foreground md:flex"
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
        <Button
          class={`hidden rounded-none md:inline-flex ${surfaceButton}`}
          asChild={(p) => <a href="#install" {...p()} />}
        >
          Get started
        </Button>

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
                    class="block px-2 py-2 text-sm text-foreground hover:bg-muted"
                  >
                    {link}
                  </a>
                )}
              </For>
            </nav>
            <SheetFooter>
              <Button
                class={`w-full rounded-none ${surfaceButton}`}
                asChild={(p) => <a href="#install" {...p()} />}
              >
                Get started
              </Button>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

/** The bar over a stand-in page, for the catalog preview. */
export function Navbar03Preview() {
  return (
    <div class="min-h-[480px] bg-background">
      <Navbar03 />
      <div class="mx-auto max-w-7xl px-6 py-16 text-center" aria-hidden="true">
        <div class="mx-auto h-12 w-2/3 max-w-2xl bg-muted" />
        <div class="mx-auto mt-4 h-4 w-1/3 bg-muted/70" />
        <div class="mt-12 grid gap-4 sm:grid-cols-2">
          <div class="h-48 bg-muted/50" />
          <div class="h-48 bg-muted/50" />
        </div>
      </div>
    </div>
  );
}
