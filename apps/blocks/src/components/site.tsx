/** Pieces the site's pages share: the page heading, cards, chips and the previous and next links. */
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@solidui/ui/breadcrumb";
import { Link } from "@tanstack/solid-router";
import ArrowLeft from "lucide-solid/icons/arrow-left";
import ArrowRight from "lucide-solid/icons/arrow-right";
import { For, type JSX, Show, children } from "solid-js";

import { cn } from "@/lib/utils";

import { Thumbnail } from "./preview";

/** The three kinds of thing the site lists, and where each list lives. */
export const INDEXES = {
  pages: { label: "Pages", to: "/pages" },
  blocks: { label: "Blocks", to: "/blocks" },
  effects: { label: "Effects", to: "/effects" },
} as const;

export type IndexId = keyof typeof INDEXES;

/**
 * The top of a page: where it sits, its title and a lede. `children` go to the
 * right of the text on wide windows (an install command, a count).
 */
export function PageHeader(props: {
  title: string;
  lede?: JSX.Element;
  /** The index this page belongs to, for the breadcrumb. Left out on the indexes themselves. */
  index?: IndexId;
  /** A second breadcrumb step: a block's category. */
  group?: string;
  children?: JSX.Element;
}) {
  // Resolved once: reading `props.children` for the test and again to render
  // would build the elements twice, which breaks hydration.
  const aside = children(() => props.children);
  const lede = children(() => props.lede);
  return (
    <header class="grid gap-8 px-4 py-10 *:min-w-0 sm:px-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:py-12">
      <div>
        <Show when={props.index}>
          {(index) => (
            <Breadcrumb class="mb-4">
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink
                    asChild={(p) => (
                      <Link to={INDEXES[index()].to} {...p()}>
                        {INDEXES[index()].label}
                      </Link>
                    )}
                  />
                </BreadcrumbItem>
                <Show when={props.group}>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>{props.group}</BreadcrumbItem>
                </Show>
              </BreadcrumbList>
            </Breadcrumb>
          )}
        </Show>
        <h1 class="text-4xl font-semibold tracking-[-0.03em] text-balance">
          {props.title}
        </h1>
        <Show when={lede()}>
          <p class="mt-3 max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground">
            {lede()}
          </p>
        </Show>
      </div>
      <Show when={aside()}>
        <div class="lg:w-104">{aside()}</div>
      </Show>
    </header>
  );
}

/** A heading inside a page, over a grid of cards or a block of text. */
export function SectionTitle(props: { title: string; lede?: JSX.Element; id?: string }) {
  // Resolved once: reading a JSX prop builds its elements again each time, and
  // doing that for the test and then the render breaks hydration.
  const lede = children(() => props.lede);
  return (
    <div class="px-4 pt-10 pb-6 sm:px-6">
      <h2 id={props.id} class="text-2xl font-semibold tracking-[-0.02em]">
        {props.title}
      </h2>
      <Show when={lede()}>
        <p class="mt-2 max-w-2xl text-pretty text-muted-foreground">{lede()}</p>
      </Show>
    </div>
  );
}

/**
 * The grid cards go in. Every card draws its right and bottom edge and the
 * clip hides the outer ones, so the dashed lines never double up. `class`
 * sets the columns.
 */
export function CardGrid(props: { class?: string; children: JSX.Element }) {
  return (
    <div class="overflow-hidden border-t border-dashed border-border">
      <ul class={cn("-mr-px -mb-px grid *:min-w-0", props.class)}>{props.children}</ul>
    </div>
  );
}

/**
 * A block or page as a card: its live thumbnail over its title. The whole
 * card is one link. `shape` sets the thumbnail's proportions.
 */
export function ItemCard(props: {
  kind: "blocks" | "pages";
  name: string;
  title: string;
  /** A line under the title: a description, or what it is built from. */
  note?: JSX.Element;
  /** A short fact set beside the title: how many blocks a page has. */
  meta?: string;
  shape?: string;
}) {
  return (
    <li class="group relative flex flex-col border-r border-b border-dashed border-border transition-colors hover:bg-muted/50 has-[a:focus-visible]:bg-muted/50">
      <div class="p-3 pb-0 sm:p-4 sm:pb-0">
        <Thumbnail
          name={props.name}
          title={props.title}
          class={cn(
            "rounded-md border border-border shadow-[0_12px_30px_-22px_rgb(0_0_0/0.35)]",
            props.shape ?? "aspect-[16/10]",
          )}
        />
      </div>
      <div class="flex grow flex-col gap-1 px-3 pt-3 pb-4 sm:px-4">
        <div class="flex items-baseline justify-between gap-3">
          <Link
            to={props.kind === "pages" ? "/pages/$name" : "/blocks/$name"}
            params={{ name: props.name }}
            class="text-sm font-medium outline-none after:absolute after:inset-0"
          >
            {props.title}
          </Link>
          <Show when={props.meta}>
            <span class="shrink-0 text-xs text-muted-foreground tabular-nums">
              {props.meta}
            </span>
          </Show>
        </div>
        <Show when={props.note}>
          <p class="text-sm text-pretty text-muted-foreground">{props.note}</p>
        </Show>
      </div>
    </li>
  );
}

const chipClass =
  "rounded-md border border-border px-2 py-0.5 font-mono text-xs text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground";

/** A row of small links: the blocks in a page, the effects in a block. */
export function Chips(props: {
  items: string[];
  /** Renders one chip's link; spread `link` onto it. */
  children: (name: string, link: { class: string }) => JSX.Element;
  class?: string;
}) {
  return (
    <ul class={cn("flex flex-wrap gap-1.5", props.class)}>
      <For each={props.items}>
        {(name) => <li>{props.children(name, { class: chipClass })}</li>}
      </For>
    </ul>
  );
}

/** Links to the items before and after this one in its list. */
export function PrevNext(props: {
  to: "/pages/$name" | "/blocks/$name" | "/effects/$name";
  previous?: { name: string; title: string };
  next?: { name: string; title: string };
}) {
  const linkClass =
    "group flex flex-col gap-1 px-4 py-6 transition-colors hover:bg-muted/50 sm:px-6";
  return (
    <nav aria-label="Previous and next" class="grid grid-cols-2 *:min-w-0">
      <div class="border-r border-dashed border-border">
        <Show when={props.previous}>
          {(item) => (
            <Link to={props.to} params={{ name: item().name }} class={linkClass}>
              <span class="flex items-center gap-1.5 text-sm text-muted-foreground">
                <ArrowLeft class="size-3.5" />
                Previous
              </span>
              <span class="truncate font-medium">{item().title}</span>
            </Link>
          )}
        </Show>
      </div>
      <div>
        <Show when={props.next}>
          {(item) => (
            <Link
              to={props.to}
              params={{ name: item().name }}
              class={cn(linkClass, "items-end text-right")}
            >
              <span class="flex items-center gap-1.5 text-sm text-muted-foreground">
                Next
                <ArrowRight class="size-3.5" />
              </span>
              <span class="max-w-full truncate font-medium">{item().title}</span>
            </Link>
          )}
        </Show>
      </div>
    </nav>
  );
}
