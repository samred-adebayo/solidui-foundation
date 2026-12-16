// oxlint-disable-next-line typescript/triple-slash-reference -- the index is a virtual module, so its types are a declaration file, which nothing can import.
/// <reference path="./site-search.d.ts" />
/**
 * Search, in the header of all three sites: a button (and ⌘K or Ctrl K) that
 * opens a palette over every component, chart, block, page, effect and guide
 * in the family, whichever site it is on.
 *
 * The list is built by `vite/search.ts` and fetched the first time the palette
 * opens. A result on this site goes through `navigate`, the site's router; a
 * result on another site is a normal page load.
 */
import SearchIcon from "lucide-solid/icons/search";
import { createMemo, createSignal, For, onCleanup, onMount, Show } from "solid-js";

import { Button } from "@/components/ui/button/button";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command/command";
import { Kbd } from "@/components/ui/kbd/kbd";

import { SECTION_ORDER, SECTIONS, type SectionId, sectionHref } from "./config";

export type SearchEntry = (typeof import("virtual:site-search"))["ENTRIES"][number];

/** How many results a section shows. More than this and the list stops being a glance. */
const PER_SECTION = 6;

/**
 * How well an entry answers a query: 0 for not at all. Every word typed has to
 * be somewhere in the entry; a match in the title counts for more than one in
 * the summary, and the start of the title or of a word in it for more again.
 */
export function score(entry: SearchEntry, query: string): number {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return 0;
  const title = entry.title.toLowerCase();
  const rest = `${entry.kind} ${entry.summary} ${entry.keywords ?? ""}`.toLowerCase();
  let total = 0;
  for (const word of words) {
    const at = title.indexOf(word);
    if (at === 0) total += 100;
    else if (at > 0 && /[\s\-/]/.test(title[at - 1] ?? "")) total += 60;
    else if (at > 0) total += 40;
    else if (rest.includes(word)) total += 10;
    else return 0;
  }
  if (title === words.join(" ")) total += 50;
  // A whole page before a part of one, and a short title before a long one.
  if (entry.path.includes("#")) total -= 15;
  return total - Math.min(title.length, 40) / 10;
}

/** The entries to show for a query, grouped by section, this site's first. */
export function results(
  entries: SearchEntry[],
  query: string,
  here: SectionId,
): { section: SectionId; entries: SearchEntry[] }[] {
  const typed = query.trim() !== "";
  const order = [here, ...SECTION_ORDER.filter((section) => section !== here)];
  return order
    .map((section) => {
      const inSection = entries.filter((entry) => entry.section === section);
      const found = typed
        ? inSection
            .map((entry) => ({ entry, points: score(entry, query) }))
            .filter((match) => match.points > 0)
            .sort((a, b) => b.points - a.points)
            .map((match) => match.entry)
        : inSection.filter((entry) => entry.top);
      return { section, entries: found.slice(0, PER_SECTION) };
    })
    .filter((group) => group.entries.length > 0);
}

export function SiteSearch(props: {
  /** The site this is on. */
  section: SectionId;
  /** Goes to an address on this site without a reload. A page load when left out. */
  navigate?: (path: string) => void;
}) {
  const [open, setOpen] = createSignal(false);
  const [query, setQuery] = createSignal("");
  const [entries, setEntries] = createSignal<SearchEntry[]>();
  // ⌘ on a Mac, Ctrl elsewhere. Known only in the browser, so it starts as the
  // server rendered it.
  const [shortcut, setShortcut] = createSignal("⌘K");

  let loading: Promise<void> | undefined;
  const load = () => {
    loading ??= import("virtual:site-search").then((index) => {
      setEntries(index.ENTRIES);
    });
  };

  onMount(() => {
    if (!/Mac|iPhone|iPad/.test(navigator.platform)) setShortcut("Ctrl K");
    const onKey = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        load();
        setOpen((value) => !value);
      }
    };
    window.addEventListener("keydown", onKey);
    onCleanup(() => window.removeEventListener("keydown", onKey));
  });

  const groups = createMemo(() => results(entries() ?? [], query(), props.section));

  const go = (entry: SearchEntry) => {
    setOpen(false);
    if (entry.section === props.section && props.navigate) props.navigate(entry.path);
    else window.location.assign(sectionHref(entry.section, entry.path, props.section));
  };

  const show = () => {
    load();
    setOpen(true);
  };

  return (
    <>
      <Button
        variant="outline"
        size="sm"
        class="hidden w-44 justify-start gap-2 px-2.5 font-normal text-muted-foreground lg:flex xl:w-56"
        onClick={show}
        onPointerEnter={load}
        onFocus={load}
      >
        <SearchIcon />
        Search
        <Kbd class="ml-auto">{shortcut()}</Kbd>
      </Button>
      <Button
        variant="ghost"
        size="icon-sm"
        class="lg:hidden"
        aria-label="Search"
        onClick={show}
      >
        <SearchIcon />
      </Button>

      <CommandDialog
        open={open()}
        onOpenChange={(event) => {
          setOpen(event.open);
          if (!event.open) setQuery("");
        }}
        title="Search"
        description="Search the components, charts, blocks and guides"
      >
        <Command shouldFilter={false} loop loading={entries() === undefined}>
          <CommandInput
            placeholder="Search components, charts, blocks and guides"
            aria-label="Search"
            value={query()}
            onInput={(event) => setQuery(event.currentTarget.value)}
          />
          <CommandList class="max-h-[min(26rem,60vh)]">
            <CommandEmpty>Nothing matches “{query()}”.</CommandEmpty>
            <For each={groups()}>
              {(group) => (
                <CommandGroup heading={SECTIONS[group.section].label}>
                  <For each={group.entries}>
                    {(entry) => (
                      <CommandItem
                        value={`${entry.section}:${entry.path}`}
                        label={entry.title}
                        onSelect={() => go(entry)}
                        class="flex-col items-start gap-0.5"
                      >
                        <span class="flex w-full items-baseline gap-2">
                          <span class="font-medium">{entry.title}</span>
                          <span class="ml-auto shrink-0 text-xs text-muted-foreground">
                            {entry.kind}
                          </span>
                        </span>
                        <Show when={entry.summary}>
                          <span class="line-clamp-1 w-full text-xs text-muted-foreground">
                            {entry.summary}
                          </span>
                        </Show>
                      </CommandItem>
                    )}
                  </For>
                </CommandGroup>
              )}
            </For>
          </CommandList>
        </Command>
      </CommandDialog>
    </>
  );
}
