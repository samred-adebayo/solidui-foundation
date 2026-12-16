import { BLOCKS, type BlockCategory } from "@solidui/blocks/catalog";
import { GuideRails } from "@solidui/effects/guide-rails";
import { createFileRoute } from "@tanstack/solid-router";
import { For, createSignal, onCleanup, onMount } from "solid-js";

import { CardGrid, ItemCard, PageHeader, SectionTitle } from "~/components/site";
import { BLOCK_GROUPS } from "~/lib/blocks";
import { SITE_NAME } from "~/lib/site";

const description = `${BLOCKS.length} page sections for SolidJS, from the navbar to the footer. Each preview is the block itself, running at desktop width.`;

export const Route = createFileRoute("/_site/blocks/")({
  head: () => ({
    meta: [
      { title: `Blocks — ${SITE_NAME}` },
      { name: "description", content: description },
    ],
  }),
  component: BlocksIndex,
});

function BlocksIndex() {
  const [current, setCurrent] = createSignal(BLOCK_GROUPS[0]?.category);
  let sections!: HTMLDivElement;

  // The category whose section crosses a line a little under the header is
  // the one the rail marks.
  onMount(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setCurrent(entry.target.id as BlockCategory);
        }
      },
      { rootMargin: "-25% 0px -70% 0px" },
    );
    for (const section of sections.children) observer.observe(section);
    onCleanup(() => observer.disconnect());
  });

  return (
    <main>
      <GuideRails top={false}>
        <PageHeader title="Blocks" lede={description} />
      </GuideRails>
      <GuideRails>
        <div class="lg:grid lg:grid-cols-[15rem_minmax(0,1fr)]">
          {/* A column beside the blocks on wide windows, a row that scrolls
              sideways above them on narrow ones. Sticky either way. */}
          <nav
            aria-label="Categories"
            class="sticky top-14 z-30 flex gap-1 overflow-x-auto border-b border-dashed border-border bg-background/90 px-2 py-2 backdrop-blur-sm lg:max-h-[calc(100vh-3.5rem)] lg:flex-col lg:gap-0.5 lg:self-start lg:border-b-0 lg:bg-transparent lg:px-3 lg:py-6 lg:backdrop-blur-none"
          >
            <For each={BLOCK_GROUPS}>
              {(group) => (
                <a
                  href={`#${group.category}`}
                  aria-current={current() === group.category ? "true" : undefined}
                  class="flex shrink-0 items-baseline justify-between gap-3 rounded-md px-2.5 py-1.5 text-sm whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground aria-[current]:bg-muted aria-[current]:font-medium aria-[current]:text-foreground"
                >
                  {group.title}
                  <span class="text-xs font-normal text-muted-foreground tabular-nums">
                    {group.blocks.length}
                  </span>
                </a>
              )}
            </For>
          </nav>

          <div ref={sections} class="border-dashed border-border lg:border-l">
            <For each={BLOCK_GROUPS}>
              {(group) => (
                <section
                  id={group.category}
                  // Clear of the header, and of the category row on narrow windows.
                  class="scroll-mt-28 border-dashed border-border not-first:border-t lg:scroll-mt-14"
                >
                  <SectionTitle title={group.title} lede={group.description} />
                  <CardGrid class="sm:grid-cols-2 lg:grid-cols-3">
                    <For each={group.blocks}>
                      {(block) => (
                        <ItemCard kind="blocks" name={block.name} title={block.title} />
                      )}
                    </For>
                  </CardGrid>
                </section>
              )}
            </For>
          </div>
        </div>
      </GuideRails>
    </main>
  );
}
