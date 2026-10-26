/**
 * Navbar 06 — a minimal white bar: a mark and name, a few quiet links, a text
 * "Log in" and a tactile brand-coloured call to action (the Surface Button
 * look). A hairline appears under it once the page scrolls. Below md the
 * links move into a sheet from the right.
 *
 * Use Navbar06 in your layout; Navbar06Preview only gives the catalog preview
 * a page to sit over. Placeholder links for a made-up product, Storefront AI.
 */
import Menu from "lucide-solid/icons/menu";
import { For, createSignal, onCleanup, onMount } from "solid-js";

import { surfaceButton, surfaceButtonOutline } from "@/components/effects/surface-button";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const LINKS = ["Features", "Customers", "Pricing", "FAQ"];

/** Storefront AI's mark: a shopping bag with a spark. */
export function StorefrontMark(props: { class?: string }) {
  return (
    <svg viewBox="0 0 24 24" class={props.class ?? "size-6"} aria-hidden="true">
      <path
        d="M4 8h16l-1.2 12.2a2 2 0 0 1-2 1.8H7.2a2 2 0 0 1-2-1.8Z"
        fill="currentColor"
      />
      <path
        d="M9 8V6a3 3 0 0 1 6 0v2"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
      />
      <path
        d="m12 11.5.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9Z"
        fill="var(--background)"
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
      <StorefrontMark class="size-6 text-brand" />
      Storefront AI
    </a>
  );
}

export function Navbar06() {
  const [scrolled, setScrolled] = createSignal(false);
  onMount(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    onCleanup(() => window.removeEventListener("scroll", onScroll));
  });

  return (
    <header
      class={`sticky top-0 z-40 border-b bg-background/90 backdrop-blur-md transition-colors ${scrolled() ? "border-border" : "border-transparent"}`}
    >
      <div class="mx-auto flex h-16 max-w-6xl items-center gap-8 px-6">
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
            href="#log-in"
            class="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Log in
          </a>
          <Button
            class={`rounded-[10px] ${surfaceButton}`}
            asChild={(p) => <a href="#start" {...p()} />}
          >
            Start building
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
                class={`w-full rounded-[10px] ${surfaceButtonOutline}`}
                asChild={(p) => <a href="#log-in" {...p()} />}
              >
                Log in
              </Button>
              <Button
                class={`w-full rounded-[10px] ${surfaceButton}`}
                asChild={(p) => <a href="#start" {...p()} />}
              >
                Start building
              </Button>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

/** The bar over a stand-in page, for the catalog preview. */
export function Navbar06Preview() {
  return (
    <div class="min-h-[480px] bg-background">
      <Navbar06 />
      <div class="mx-auto max-w-6xl px-6 py-16 text-center" aria-hidden="true">
        <div class="mx-auto h-12 w-2/3 max-w-2xl rounded-xl bg-muted" />
        <div class="mx-auto mt-4 h-12 w-1/2 max-w-xl rounded-xl bg-muted/60" />
        <div class="mt-12 h-56 rounded-3xl bg-muted/50" />
      </div>
    </div>
  );
}
