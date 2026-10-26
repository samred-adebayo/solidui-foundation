/**
 * Navbar 05 — a light, airy bar with spaced mono links: a mark and name on
 * the left, bracketed small-caps links in the middle, and one rounded call to
 * action. Below md the links move into a sheet from the right.
 *
 * Use Navbar05 in your layout; Navbar05Preview only gives the catalog preview
 * a page to sit over. Placeholder links for a made-up product, Errand.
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

const LINKS = ["How it works", "Use cases", "FAQ"];

const slug = (text: string) => `#${text.toLowerCase().replace(/\s+/g, "-")}`;

/** Errand's mark: a path with a destination dot. */
export function ErrandMark(props: { class?: string }) {
  return (
    <svg viewBox="0 0 24 24" class={props.class ?? "size-6"} aria-hidden="true">
      <circle cx="12" cy="12" r="11" fill="currentColor" />
      <path
        d="M6.5 15.5c2-5 4.5 1 7-4"
        fill="none"
        stroke="var(--background)"
        stroke-width="2"
        stroke-linecap="round"
      />
      <circle cx="16.5" cy="8.5" r="2" fill="var(--background)" />
    </svg>
  );
}

function Logo() {
  return (
    <a
      href="#top"
      class="flex items-center gap-2 font-semibold tracking-tight text-foreground"
    >
      <ErrandMark class="size-6 text-brand" />
      Errand
    </a>
  );
}

export function Navbar05() {
  return (
    <header class="sticky top-0 z-40 bg-background/85 backdrop-blur-md">
      <div class="mx-auto flex h-16 max-w-7xl items-center px-6">
        <Logo />
        <nav
          class="mx-auto hidden items-center gap-6 font-mono text-[11px] tracking-[0.15em] text-muted-foreground uppercase md:flex"
          aria-label="Main"
        >
          <For each={LINKS}>
            {(link) => (
              <a href={slug(link)} class="transition-colors hover:text-foreground">
                [ {link} ]
              </a>
            )}
          </For>
        </nav>
        <Button
          class="hidden rounded-full md:inline-flex"
          asChild={(p) => <a href="#waitlist" {...p()} />}
        >
          Join the waitlist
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
                    href={slug(link)}
                    class="block rounded-md px-2 py-2 font-mono text-xs tracking-[0.15em] text-foreground uppercase hover:bg-muted"
                  >
                    {link}
                  </a>
                )}
              </For>
            </nav>
            <SheetFooter>
              <Button
                class="w-full rounded-full"
                asChild={(p) => <a href="#waitlist" {...p()} />}
              >
                Join the waitlist
              </Button>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

/** The bar over a stand-in page, for the catalog preview. */
export function Navbar05Preview() {
  return (
    <div class="min-h-[480px] bg-background">
      <Navbar05 />
      <div class="mx-auto max-w-7xl px-6 py-6" aria-hidden="true">
        <div class="h-80 rounded-3xl bg-muted" />
      </div>
    </div>
  );
}
