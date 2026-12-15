/**
 * The top of the home page: the claim, then the finished pages themselves.
 * Pick a page and it runs in the window, with the blocks it is assembled
 * from and the one command that installs it underneath.
 */
import { BLOCKS, PAGES } from "@solidui/blocks/catalog";
import { EFFECTS } from "@solidui/effects/catalog";
import { GrainGradient } from "@solidui/effects/grain-gradient";
import { WindowFrame } from "@solidui/effects/window-frame";
import { InstallCommand } from "@solidui/site/install-command";
import { Button } from "@solidui/ui/button";
import { ToggleGroup, ToggleGroupItem } from "@solidui/ui/toggle-group";
import { Link } from "@tanstack/solid-router";
import { For, Show, createSignal } from "solid-js";

import { Thumbnail } from "~/components/preview";
import { Chips } from "~/components/site";
import { shortName } from "~/lib/blocks";
import { REGISTRY_URL } from "~/lib/site";

/** The page the window opens on. */
const FIRST = "tempo-01";

export function Hero() {
  const [name, setName] = createSignal(FIRST);
  const page = () => PAGES.find((entry) => entry.name === name()) ?? PAGES[0]!;

  return (
    <>
      <div class="grid *:min-w-0 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end">
        <h1 class="px-4 pt-14 pb-8 text-5xl leading-[1.02] font-semibold tracking-[-0.04em] text-balance sm:px-6 sm:text-6xl lg:pt-16 lg:pb-12">
          Landing pages, already built.
          <span class="mt-1 block font-serif text-[1.18em] leading-[0.95] font-normal tracking-[-0.02em] text-brand italic">
            Take one whole, or in parts.
          </span>
        </h1>
        <div class="px-4 pb-10 sm:px-6 lg:pb-12">
          <p class="max-w-md text-lg leading-relaxed text-pretty text-muted-foreground">
            {PAGES.length} complete pages, {BLOCKS.length} sections and {EFFECTS.length}{" "}
            effects for SolidJS. Everything you see is the component itself running, and
            one command copies it into your app with what it depends on.
          </p>
          <div class="mt-6 flex flex-wrap gap-2">
            <Button
              size="lg"
              asChild={(p) => (
                <Link to="/pages" {...p()}>
                  See the {PAGES.length} pages
                </Link>
              )}
            />
            <Button
              variant="outline"
              size="lg"
              asChild={(p) => (
                <Link to="/blocks" {...p()}>
                  Browse {BLOCKS.length} blocks
                </Link>
              )}
            />
          </div>
        </div>
      </div>

      <div class="flex items-center justify-between gap-4 overflow-x-auto border-t border-dashed border-border px-4 py-2 sm:px-6">
        <ToggleGroup
          size="sm"
          aria-label="Page"
          value={[name()]}
          // Pressing the current page again would leave none chosen.
          onValueChange={(e) => setName(e.value[0] ?? name())}
        >
          <For each={PAGES}>
            {(entry) => (
              <ToggleGroupItem value={entry.name}>
                {shortName(entry.name)}
              </ToggleGroupItem>
            )}
          </For>
        </ToggleGroup>
        <p class="hidden shrink-0 text-sm text-muted-foreground lg:block">
          {page().title}
        </p>
      </div>

      <div class="relative overflow-hidden border-t border-dashed border-border px-4 py-8 sm:px-10 sm:py-12 lg:px-16">
        <GrainGradient
          colors={["oklch(0.86 0.1 85)", "oklch(0.7 0.16 35)", "oklch(0.62 0.15 265)"]}
          base="oklch(0.42 0.12 275)"
          grain={0.5}
        />
        <WindowFrame
          address={`${shortName(page().name).toLowerCase()}.example.com`}
          class="relative shadow-[0_40px_80px_-30px_rgb(0_0_0/0.55)]"
        >
          {/* Keyed, so each page gets a fresh frame that fades in once it has loaded. */}
          <Show when={name()} keyed>
            {(current) => (
              <Thumbnail
                name={current}
                title={page().title}
                class="aspect-[4/3] sm:aspect-[16/10]"
              />
            )}
          </Show>
        </WindowFrame>
      </div>

      <div class="grid border-t border-dashed border-border *:min-w-0 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <div class="px-4 py-6 sm:px-6">
          <p class="text-sm text-muted-foreground">
            {page().title}: {page().blocks.length} blocks, top to bottom
          </p>
          <Chips items={page().blocks} class="mt-3">
            {(block, link) => (
              <Link to="/blocks/$name" params={{ name: block }} {...link}>
                {block}
              </Link>
            )}
          </Chips>
        </div>
        <div class="border-t border-dashed border-border px-4 py-6 sm:px-6 lg:border-t-0 lg:border-l">
          <InstallCommand url={`${REGISTRY_URL}/${page().name}.json`} />
          <Link
            to="/pages/$name"
            params={{ name: page().name }}
            class="mt-3 inline-block text-sm font-medium underline underline-offset-4"
          >
            Open {shortName(page().name)} at full size
          </Link>
        </div>
      </div>
    </>
  );
}
