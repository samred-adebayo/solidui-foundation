/**
 * The footer all three SolidUI sites share: what the family is, a column of
 * links per site, and the credits.
 *
 * Every link is a plain anchor. A link to the site the footer is on is a bare
 * path, so it stays on whatever host is serving the page; the others are full
 * URLs from the config.
 */
import { For } from "solid-js";

import { cn } from "@/lib/utils";

import { SiteMark } from "./brand";
import {
  FAMILY_NAME,
  FAMILY_TAGLINE,
  GITHUB_URL,
  SECTION_ORDER,
  SECTIONS,
  type SectionId,
  sectionHref,
} from "./config";

type FooterLink = { label: string; path: string };

/** Pages worth a footer link on each site. Each path must exist on that site. */
const SECTION_LINKS: Record<SectionId, FooterLink[]> = {
  components: [
    { label: "All components", path: "/components" },
    { label: "Installation", path: "/docs/installation" },
    { label: "Theming", path: "/docs/theming" },
    { label: "Composition", path: "/docs/composition" },
  ],
  charts: [
    { label: "Introduction", path: "/docs/introduction" },
    { label: "Installation", path: "/docs/installation" },
    { label: "Chart config", path: "/docs/chart-config" },
  ],
  blocks: [
    { label: "Pages", path: "/pages" },
    { label: "All blocks", path: "/blocks" },
    { label: "Effects", path: "/effects" },
  ],
};

const linkClass =
  "text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline";

export type SiteFooterProps = {
  /** The site this footer is on. */
  section: SectionId;
  /** Hold the footer to the page container and draw the guide rails at its edges. */
  contained?: boolean;
};

export function SiteFooter(props: SiteFooterProps) {
  return (
    <footer
      data-slot="site-footer"
      class={cn("border-t border-border text-sm", props.contained && "border-dashed")}
    >
      <div
        class={cn(
          "mx-auto max-w-6xl px-4 sm:px-6",
          props.contained && "border-x border-dashed border-border",
        )}
      >
        <div class="grid gap-x-8 gap-y-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr_1fr]">
          <div class="max-w-xs">
            <a
              href={sectionHref("components", "/", props.section)}
              class="flex items-center gap-2 font-semibold tracking-tight"
            >
              <SiteMark class="size-5 text-brand" />
              {FAMILY_NAME}
            </a>
            <p class="mt-3 leading-relaxed text-pretty text-muted-foreground">
              {FAMILY_TAGLINE}
            </p>
          </div>

          <For each={SECTION_ORDER}>
            {(id) => (
              <nav aria-label={SECTIONS[id].label}>
                <a
                  href={sectionHref(id, "/", props.section)}
                  class="font-medium underline-offset-4 hover:underline"
                >
                  {SECTIONS[id].label}
                </a>
                <ul class="mt-3 flex flex-col gap-2">
                  <For each={SECTION_LINKS[id]}>
                    {(link) => (
                      <li>
                        <a
                          href={sectionHref(id, link.path, props.section)}
                          class={linkClass}
                        >
                          {link.label}
                        </a>
                      </li>
                    )}
                  </For>
                </ul>
              </nav>
            )}
          </For>

          <nav aria-label="Project">
            <span class="font-medium">Project</span>
            <ul class="mt-3 flex flex-col gap-2">
              <li>
                <a href={GITHUB_URL} target="_blank" rel="noreferrer" class={linkClass}>
                  Source on GitHub
                </a>
              </li>
              <li>
                <a
                  href={`${GITHUB_URL}/issues`}
                  target="_blank"
                  rel="noreferrer"
                  class={linkClass}
                >
                  Report an issue
                </a>
              </li>
              <li>
                <a
                  href={`${GITHUB_URL}/blob/main/LICENSE`}
                  target="_blank"
                  rel="noreferrer"
                  class={linkClass}
                >
                  MIT licence
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <p class="border-t border-dashed border-border py-6 leading-relaxed text-pretty text-muted-foreground">
          Built on{" "}
          <a href="https://ark-ui.com" target="_blank" rel="noreferrer" class={linkClass}>
            Ark UI
          </a>
          ,{" "}
          <a
            href="https://echarts.apache.org"
            target="_blank"
            rel="noreferrer"
            class={linkClass}
          >
            Apache ECharts
          </a>{" "}
          and Tailwind v4. The components follow{" "}
          <a
            href="https://ui.shadcn.com"
            target="_blank"
            rel="noreferrer"
            class={linkClass}
          >
            shadcn/ui
          </a>
          ; the charts are a SolidJS port of{" "}
          <a
            href="https://evilcharts.com"
            target="_blank"
            rel="noreferrer"
            class={linkClass}
          >
            EvilCharts
          </a>{" "}
          by Gurbinder.
        </p>
      </div>
    </footer>
  );
}
