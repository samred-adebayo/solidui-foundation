/**
 * "On this page": the sections of a docs page, with the one being read marked.
 *
 * It is a list and nothing else, so each site puts it in its own rail. The
 * sections come from the page (parsed at build time, or registered as it
 * renders), not from the DOM after mount: the list is in the HTML the server
 * sends, and only the marking waits for the browser.
 */
import { createSignal, For, onCleanup, onMount } from "solid-js";

import { cn } from "@/lib/utils";

export type PageSection = {
  /** The id of the element the link jumps to. */
  id: string;
  title: string;
  /** 3 for a section inside a section, which is indented. */
  depth?: 2 | 3;
};

/** How far below the top of the window a heading counts as reached, in px. */
const READING_LINE = 120;

export function OnThisPage(props: {
  sections: PageSection[];
  title?: string;
  class?: string;
}) {
  const [current, setCurrent] = createSignal<string>();

  onMount(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      // The last section whose heading has passed the reading line. At the
      // end of the page the last section may never reach it, so being at the
      // bottom counts as reading the last one.
      let reached: string | undefined;
      for (const section of props.sections) {
        const element = document.getElementById(section.id);
        if (element && element.getBoundingClientRect().top <= READING_LINE) {
          reached = section.id;
        }
      }
      const page = document.documentElement;
      const atEnd = window.innerHeight + window.scrollY >= page.scrollHeight - 2;
      if (atEnd && window.scrollY > 0) reached = props.sections.at(-1)?.id ?? reached;
      setCurrent(reached);
    };
    const schedule = () => {
      if (frame === 0) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    onCleanup(() => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    });
  });

  return (
    <nav class={cn("text-sm", props.class)} aria-label={props.title ?? "On this page"}>
      <p class="mb-2 font-medium text-foreground">{props.title ?? "On this page"}</p>
      <ul class="flex flex-col border-l border-border">
        <For each={props.sections}>
          {(section) => (
            <li>
              <a
                href={`#${section.id}`}
                aria-current={current() === section.id ? "location" : undefined}
                class={cn(
                  "-ml-px block border-l border-transparent py-1 pr-1 text-pretty text-muted-foreground transition-colors hover:text-foreground aria-[current]:border-foreground aria-[current]:text-foreground",
                  section.depth === 3 ? "pl-6" : "pl-3",
                )}
              >
                {section.title}
              </a>
            </li>
          )}
        </For>
      </ul>
    </nav>
  );
}
