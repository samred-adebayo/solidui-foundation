/**
 * Navbar 08 — an editorial bar: a serif wordmark, plain links and one
 * brand-coloured pill ("Book an intro"). Below md the links move into a sheet
 * from the right.
 *
 * The pill uses brand / brand-foreground, so a bright accent (lime, say) gets
 * dark text. Use Navbar08 in your layout; Navbar08Preview only gives the
 * catalog preview a page to sit over. Placeholder links for a made-up firm,
 * Northfield.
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

const LINKS = ["Services", "Clients", "Contact"];

/** Northfield's mark: a north arrow over a field line. */
export function NorthfieldMark(props: { class?: string }) {
  return (
    <svg viewBox="0 0 24 24" class={props.class ?? "size-6"} aria-hidden="true">
      <path d="M12 2 17 13h-10Z" fill="currentColor" />
      <path
        d="M3 18c3-2 6-2 9 0s6 2 9 0M3 22c3-2 6-2 9 0s6 2 9 0"
        fill="none"
        stroke="currentColor"
        stroke-width="1.6"
        stroke-linecap="round"
      />
    </svg>
  );
}

function Logo() {
  return (
    <a href="#top" class="flex items-center gap-2 text-foreground">
      <NorthfieldMark class="size-5" />
      <span class="font-serif text-2xl leading-none">Northfield</span>
    </a>
  );
}

export function Navbar08() {
  return (
    <header class="sticky top-0 z-40 bg-background/85 backdrop-blur-md">
      <div class="mx-auto flex h-16 max-w-7xl items-center gap-10 px-6">
        <Logo />
        <nav
          class="hidden items-center gap-7 text-sm text-muted-foreground md:flex"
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
          class="ml-auto hidden rounded-full bg-brand text-brand-foreground hover:bg-brand/85 md:inline-flex"
          asChild={(p) => <a href="#contact" {...p()} />}
        >
          Book an intro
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
                    class="block border-b border-border px-2 py-3 font-serif text-xl text-foreground"
                  >
                    {link}
                  </a>
                )}
              </For>
            </nav>
            <SheetFooter>
              <Button
                class="w-full rounded-full bg-brand text-brand-foreground hover:bg-brand/85"
                asChild={(p) => <a href="#contact" {...p()} />}
              >
                Book an intro
              </Button>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

/** The bar over a stand-in page, for the catalog preview. */
export function Navbar08Preview() {
  return (
    <div class="min-h-[480px] bg-background">
      <Navbar08 />
      <div class="mx-auto max-w-7xl px-6 py-12" aria-hidden="true">
        <div class="h-14 w-3/4 rounded-lg bg-muted" />
        <div class="mt-3 h-14 w-1/2 rounded-lg bg-muted" />
        <div class="mt-10 h-64 rounded-[2rem] bg-muted/60" />
      </div>
    </div>
  );
}
