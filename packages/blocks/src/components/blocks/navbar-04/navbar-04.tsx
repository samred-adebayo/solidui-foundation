/**
 * Navbar 04 — a floating pill: the bar sits a little below the top edge,
 * rounded all the way, frosted over whatever scrolls beneath it. Logo, centred
 * links, a quiet sign-in and one call to action. Below md the links move into
 * a sheet from the right.
 *
 * Use Navbar04 in your layout; Navbar04Preview only gives the catalog preview
 * a page to sit over. Placeholder links for a made-up product, Tempo.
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

const LINKS = ["Product", "Features", "Pricing", "FAQ"];

/** Tempo's mark: three beats of rising height. */
export function TempoMark(props: { class?: string }) {
  return (
    <svg viewBox="0 0 24 24" class={props.class ?? "size-6"} aria-hidden="true">
      <rect width="24" height="24" rx="7" fill="currentColor" />
      <path
        d="M7 15v2M12 10v7M17 6v11"
        stroke="var(--brand-foreground)"
        stroke-width="2.4"
        stroke-linecap="round"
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
      <TempoMark class="size-6 text-brand" />
      Tempo
    </a>
  );
}

export function Navbar04() {
  return (
    <header class="sticky top-4 z-40 px-4">
      <div class="mx-auto flex h-14 max-w-4xl items-center rounded-full border border-border bg-background/75 pr-2 pl-5 shadow-sm backdrop-blur-md">
        <Logo />
        <nav
          class="mx-auto hidden items-center gap-1 text-sm text-muted-foreground md:flex"
          aria-label="Main"
        >
          <For each={LINKS}>
            {(link) => (
              <a
                href={`#${link.toLowerCase()}`}
                class="rounded-full px-3 py-1.5 transition-colors hover:bg-muted hover:text-foreground"
              >
                {link}
              </a>
            )}
          </For>
        </nav>
        <div class="hidden items-center gap-1 md:flex">
          <Button
            variant="ghost"
            class="rounded-full"
            asChild={(p) => <a href="#sign-in" {...p()} />}
          >
            Sign in
          </Button>
          <Button class="rounded-full" asChild={(p) => <a href="#start" {...p()} />}>
            Start free
          </Button>
        </div>

        <Sheet>
          <SheetTrigger
            asChild={(p) => (
              <Button
                variant="ghost"
                size="icon-sm"
                class="ml-auto rounded-full md:hidden"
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
                    class="block rounded-lg px-2 py-2 text-sm text-foreground hover:bg-muted"
                  >
                    {link}
                  </a>
                )}
              </For>
            </nav>
            <SheetFooter class="flex-col gap-2">
              <Button
                variant="outline"
                class="w-full rounded-full"
                asChild={(p) => <a href="#sign-in" {...p()} />}
              >
                Sign in
              </Button>
              <Button
                class="w-full rounded-full"
                asChild={(p) => <a href="#start" {...p()} />}
              >
                Start free
              </Button>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

/** The pill over a stand-in page, for the catalog preview. */
export function Navbar04Preview() {
  return (
    <div class="min-h-[480px] bg-muted/40 pt-4">
      <Navbar04 />
      <div class="mx-auto max-w-4xl px-6 py-16 text-center" aria-hidden="true">
        <div class="mx-auto h-12 w-2/3 rounded-full bg-muted" />
        <div class="mx-auto mt-4 h-4 w-1/3 rounded-full bg-muted/70" />
        <div class="mt-12 h-56 rounded-3xl bg-muted/60" />
      </div>
    </div>
  );
}
