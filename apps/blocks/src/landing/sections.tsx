/** The home page's sections under the hero. */
import { BLOCKS, PAGES, type BlockCategory } from "@solidui/blocks/catalog";
import chartRegistry from "@solidui/charts/src/registry.json";
import { EFFECTS } from "@solidui/effects/catalog";
import { SECTIONS } from "@solidui/site/config";
import { InstallCommand } from "@solidui/site/install-command";
import { SectionHeading } from "@solidui/site/section-heading";
import uiRegistry from "@solidui/ui/registry.json";
import { Link } from "@tanstack/solid-router";
import ArrowUpRight from "lucide-solid/icons/arrow-up-right";
import { For, type JSX, createSignal } from "solid-js";

import { EffectCard } from "~/components/effect-card";
import {
  PreviewStage,
  Thumbnail,
  type ViewportId,
  ViewportToggle,
} from "~/components/preview";
import { CardGrid } from "~/components/site";
import { BLOCK_GROUPS, findBlock, usesOf } from "~/lib/blocks";
import { REGISTRY_URL } from "~/lib/site";

const components = uiRegistry.items.filter((item) => item.type === "registry:ui");
const charts = chartRegistry.items.filter((item) => item.type === "registry:component");

const linkClass = "text-sm font-medium underline underline-offset-4";

// ─── Counts ───────────────────────────────────────────────────────────────────

const cellClass =
  "group flex flex-col gap-1 border-dashed border-border px-4 py-6 transition-colors hover:bg-muted/50 sm:px-6";

function Count(props: { value: number; children: JSX.Element }) {
  return (
    <>
      <span class="text-4xl leading-none font-semibold tracking-[-0.03em] tabular-nums">
        {props.value}
      </span>
      <span class="text-sm text-pretty text-muted-foreground group-hover:text-foreground">
        {props.children}
      </span>
    </>
  );
}

/** What the site holds, each count a link to where it lives. */
export function Counts() {
  return (
    <div class="grid grid-cols-2 *:min-w-0 lg:grid-cols-4">
      <Link to="/pages" class={`${cellClass} border-r border-b lg:border-b-0`}>
        <Count value={PAGES.length}>finished pages, each in its own style</Count>
      </Link>
      <Link to="/blocks" class={`${cellClass} border-b lg:border-r lg:border-b-0`}>
        <Count value={BLOCKS.length}>blocks, from the navbar to the footer</Count>
      </Link>
      <Link to="/effects" class={`${cellClass} border-r`}>
        <Count value={EFFECTS.length}>effects: backgrounds, frames, moving text</Count>
      </Link>
      <a href={SECTIONS.components.url} class={cellClass}>
        <Count value={components.length}>components underneath all of it</Count>
      </a>
    </div>
  );
}

// ─── Blocks by category ───────────────────────────────────────────────────────

/** The block that stands for each category: one that reads well small. */
const COVERS: Record<BlockCategory, string> = {
  hero: "hero-13",
  features: "features-01",
  stats: "stats-01",
  "social-proof": "testimonials-01",
  conversion: "pricing-01",
  "page-chrome": "footer-01",
};

/** One door per category: a block from it, live, over the category's name. */
export function BlockCategories() {
  return (
    <>
      <SectionHeading
        title={`${BLOCKS.length} blocks to build your own`}
        lede="Every section a landing page needs, several ways each. Mix them, or start from a page and swap one out."
      >
        <Link to="/blocks" class={linkClass}>
          Browse all {BLOCKS.length} blocks
        </Link>
      </SectionHeading>
      <CardGrid class="sm:grid-cols-2 lg:grid-cols-3">
        <For each={BLOCK_GROUPS}>
          {(group) => (
            <li class="relative flex flex-col border-r border-b border-dashed border-border transition-colors hover:bg-muted/50 has-[a:focus-visible]:bg-muted/50">
              <div class="p-3 pb-0 sm:p-4 sm:pb-0">
                <Thumbnail
                  name={COVERS[group.category]}
                  title={findBlock(COVERS[group.category])?.title ?? group.title}
                  class="aspect-[16/10] rounded-md border border-border shadow-[0_12px_30px_-22px_rgb(0_0_0/0.35)]"
                />
              </div>
              <div class="flex grow flex-col gap-1 px-3 pt-3 pb-4 sm:px-4">
                <div class="flex items-baseline justify-between gap-3">
                  <Link
                    to="/blocks"
                    hash={group.category}
                    class="font-medium outline-none after:absolute after:inset-0"
                  >
                    {group.title}
                  </Link>
                  <span class="text-sm text-muted-foreground tabular-nums">
                    {group.blocks.length}
                  </span>
                </div>
                <p class="text-sm text-pretty text-muted-foreground">
                  {group.description}
                </p>
              </div>
            </li>
          )}
        </For>
      </CardGrid>
    </>
  );
}

// ─── Live, and one command ────────────────────────────────────────────────────

/** The block the section demonstrates with. */
const SAMPLE = "hero-02";

function Installed(props: { one: string; many: string; items: string[] }) {
  return (
    <div class="flex gap-4 border-t border-dashed border-border py-3 first:border-t-0">
      <dt class="w-28 shrink-0 text-sm text-muted-foreground">
        {props.items.length} {props.items.length === 1 ? props.one : props.many}
      </dt>
      <dd class="font-mono text-xs leading-5 text-pretty">{props.items.join(", ")}</dd>
    </div>
  );
}

/**
 * Two things that set the blocks apart, shown rather than claimed: the
 * preview is the block running (resize it), and one command brings in
 * everything the block is built from (listed from its imports).
 */
export function LiveAndInstall() {
  const [viewport, setViewport] = createSignal<ViewportId>("desktop");
  const sample = findBlock(SAMPLE)!;
  const uses = usesOf(SAMPLE);

  return (
    <>
      <SectionHeading
        title="Nothing here is a screenshot"
        lede="Each preview is the block running in a frame at a real screen width. Change the width and it responds, because it is the code you get."
      />
      <div class="grid border-t border-dashed border-border *:min-w-0 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <div>
          <div class="flex items-center justify-between gap-3 border-b border-dashed border-border px-4 py-2 sm:px-6">
            <Link
              to="/blocks/$name"
              params={{ name: SAMPLE }}
              class="truncate font-mono text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
            >
              {SAMPLE}
            </Link>
            <ViewportToggle value={viewport()} onChange={setViewport} />
          </div>
          <PreviewStage
            name={SAMPLE}
            title={sample.title}
            viewport={viewport()}
            class="h-[24rem] sm:h-[26rem]"
          />
        </div>

        <div class="flex flex-col border-t border-dashed border-border px-4 py-8 sm:px-6 lg:border-t-0 lg:border-l">
          <h3 class="text-xl font-semibold tracking-[-0.02em]">
            One command, and what it needs comes too
          </h3>
          <p class="mt-2 text-pretty text-muted-foreground">
            The CLI copies the block into your app, then the effects and components it
            imports, and installs their packages. This is what arrives with the block on
            the left:
          </p>
          <InstallCommand url={`${REGISTRY_URL}/${SAMPLE}.json`} class="mt-5" />
          <dl class="mt-5">
            <Installed one="effect" many="effects" items={uses.effects} />
            <Installed one="component" many="components" items={uses.ui} />
            <Installed one="chart" many="charts" items={uses.charts} />
          </dl>
        </div>
      </div>
    </>
  );
}

// ─── Effects ──────────────────────────────────────────────────────────────────

/** The effects shown on the home page, picked for range. */
const SHOWN_EFFECTS = [
  "dither-background",
  "grain-gradient",
  "terminal-session",
  "gradient-ring",
  "guide-rails",
  "fluid-gradient",
  "orbit-diagram",
  "marquee",
];

export function EffectsStrip() {
  const shown = SHOWN_EFFECTS.map((name) =>
    EFFECTS.find((effect) => effect.name === name),
  ).filter((effect) => effect !== undefined);
  return (
    <>
      <SectionHeading
        title={`${EFFECTS.length} effects under the sections`}
        lede="The backgrounds, frames and moving text the blocks are built with. Each is one component with a handful of props, usable on its own."
      >
        <Link to="/effects" class={linkClass}>
          See all {EFFECTS.length} effects
        </Link>
      </SectionHeading>
      <CardGrid class="grid-cols-2 lg:grid-cols-4">
        <For each={shown}>{(effect) => <EffectCard effect={effect} />}</For>
      </CardGrid>
    </>
  );
}

// ─── The other two sites ──────────────────────────────────────────────────────

function Sister(props: {
  href: string;
  title: string;
  body: JSX.Element;
  class?: string;
}) {
  return (
    <a
      href={props.href}
      class={`group flex flex-col gap-3 border-dashed border-border p-4 transition-colors hover:bg-muted/50 sm:p-6 ${props.class ?? ""}`}
    >
      <div class="flex items-center justify-between">
        <h3 class="text-2xl font-semibold tracking-[-0.02em]">{props.title}</h3>
        <ArrowUpRight class="size-5 text-muted-foreground transition-colors group-hover:text-foreground" />
      </div>
      <p class="max-w-md text-pretty text-muted-foreground">{props.body}</p>
    </a>
  );
}

export function Sisters() {
  const withCharts = BLOCKS.filter(
    (block) => usesOf(block.name).charts.length > 0,
  ).length;
  return (
    <>
      <SectionHeading
        title="Made from parts you can use directly"
        lede="The buttons, cards, tabs and charts inside the blocks are the same ones the other two sites document."
      />
      <div class="grid border-t border-dashed border-border *:min-w-0 lg:grid-cols-2">
        <Sister
          href={SECTIONS.components.url}
          title="Components"
          body={
            <>
              {components.length} accessible components on Ark UI and Tailwind v4. Every
              block is assembled from them, so restyling a component restyles the blocks.
            </>
          }
          class="border-b lg:border-r lg:border-b-0"
        />
        <Sister
          href={SECTIONS.charts.url}
          title="Charts"
          body={
            <>
              {charts.length} chart types on Apache ECharts. {withCharts} blocks have one
              inside, drawing from the same theme tokens as everything around it.
            </>
          }
        />
      </div>
    </>
  );
}
