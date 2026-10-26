/**
 * Navbar 07 — a bar whose links sit together in one muted capsule, like tab
 * chips: the logo on the left, the capsule in the middle, a "Book a call"
 * button on the right. Below md the links move into a sheet from the right.
 *
 * Use Navbar07 in your layout; Navbar07Preview only gives the catalog preview
 * a page to sit over. Placeholder links for a made-up studio, Lattice.
 */
import Menu from "lucide-solid/icons/menu";
import { For } from "solid-js";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const LINKS = ["Work", "Services", "Results", "FAQ"];

/** Lattice's mark: a 2×2 grid of rounded cells, one filled. */
export function LatticeMark(props: { class?: string }) {
  return (
    <svg viewBox="0 0 24 24" class={props.class ?? "size-6"} aria-hidden="true">
      <rect x="2" y="2" width="9" height="9" rx="2.5" fill="currentColor" />
      <rect
        x="13.5"
        y="2.5"
        width="8"
        height="8"
        rx="2.5"
        fill="none"
        stroke="currentColor"
        stroke-width="1.6"
      />
      <rect
        x="2.5"
        y="13.5"
        width="8"
        height="8"
        rx="2.5"
        fill="none"
        stroke="currentColor"
        stroke-width="1.6"
      />
      <rect
        x="13.5"
        y="13.5"
        width="8"
        height="8"
        rx="2.5"
        fill="none"
        stroke="currentColor"
        stroke-width="1.6"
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
      <LatticeMark class="size-6 text-brand" />
      Lattice
    </a>
  );
}

export function Navbar07() {
  return (
    <header class="sticky top-0 z-40 bg-background/85 backdrop-blur-md">
      <div class="mx-auto flex h-16 max-w-7xl items-center px-6">
        <Logo />
        <nav
          class="mx-auto hidden items-center gap-1 rounded-full bg-muted p-1 text-sm md:flex"
          aria-label="Main"
        >
          <For each={LINKS}>
            {(link) => (
              <a
                href={`#${link.toLowerCase()}`}
                class="rounded-full px-4 py-1.5 text-muted-foreground transition-colors hover:bg-background hover:text-foreground hover:shadow-xs"
              >
                {link}
              </a>
            )}
          </For>
        </nav>
        <Button
          class="hidden rounded-full md:inline-flex"
          asChild={(p) => <a href="#contact" {...p()} />}
        >
          Book a call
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
                    class="block rounded-md px-2 py-2 text-sm text-foreground hover:bg-muted"
                  >
                    {link}
                  </a>
                )}
              </For>
            </nav>
            <SheetFooter>
              <Button
                class="w-full rounded-full"
                asChild={(p) => <a href="#contact" {...p()} />}
              >
                Book a call
              </Button>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

/** The bar over a stand-in page, for the catalog preview. */
export function Navbar07Preview() {
  return (
    <div class="min-h-[480px] bg-background">
      <Navbar07 />
      <div class="mx-auto max-w-7xl px-6 py-12" aria-hidden="true">
        <div class="h-12 w-1/2 rounded-xl bg-muted" />
        <div class="mt-10 h-72 rounded-[2rem] bg-muted/60" />
      </div>
    </div>
  );
}
