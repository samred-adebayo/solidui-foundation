/**
 * Logos 01 — a logo cloud in a hairline grid. Each cell is a wordmark with a
 * small geometric mark; hovering (or focusing) a cell tints the mark with the
 * brand colour and slides in a "Case study" link.
 *
 * The logos are invented: a mark (an SVG path in a 24×24 box) and a name.
 * Replace them with your customers' logos, keeping each cell's link.
 */
import ArrowRight from "lucide-solid/icons/arrow-right";
import { For } from "solid-js";

const LOGOS = [
  { name: "Halyard", mark: "M12 2 22 20H2Z" },
  { name: "Quillbase", mark: "M4 4h7v7H4Zm9 0h7v7h-7ZM4 13h7v7H4Zm9 0h7v7h-7Z" },
  {
    name: "Orbitly",
    mark: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 5a5 5 0 1 1 0 10 5 5 0 0 1 0-10Z",
  },
  { name: "Tessellate", mark: "M12 2 21 7v10l-9 5-9-5V7Z" },
  { name: "Brightmoss", mark: "M3 21C3 11 9 3 21 3c0 12-8 18-18 18Z" },
  { name: "Northwall", mark: "M3 21V3h4l10 12V3h4v18h-4L7 9v12Z" },
  { name: "Cobalt Labs", mark: "M2 12h6l2-7 4 14 2-7h6" },
  { name: "Fieldnote", mark: "M5 3h10l4 4v14H5Zm9 0v5h5" },
];

export function Logos01() {
  return (
    <section class="bg-background py-20">
      <div class="mx-auto max-w-6xl px-6">
        <p class="text-center text-sm font-medium text-muted-foreground">
          Trusted by product teams at companies of every size
        </p>
        <div class="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-4">
          <For each={LOGOS}>
            {(logo) => (
              <a
                href="#case-study"
                class="group relative flex h-28 items-center justify-center gap-2.5 bg-background text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
              >
                <svg
                  viewBox="0 0 24 24"
                  class="size-6 transition-colors group-hover:text-brand group-focus-visible:text-brand"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d={logo.mark} />
                </svg>
                <span class="text-lg font-semibold tracking-tight">{logo.name}</span>
                <span class="absolute bottom-3 flex translate-y-1 items-center gap-1 text-xs font-medium text-brand opacity-0 transition duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                  Case study <ArrowRight class="size-3" />
                </span>
              </a>
            )}
          </For>
        </div>
      </div>
    </section>
  );
}
