/**
 * Logos 03 — a single line of customer wordmarks drifting sideways under a
 * short centred label, faded at both edges. Hovering pauses the row.
 *
 * Built on the Marquee effect, so it stops under reduced motion and screen
 * readers hear the names once. The logos are invented text wordmarks with a
 * small mark; swap in your customers'.
 */
import { For } from "solid-js";

import { Marquee } from "@/components/effects/marquee";

const LOGOS = [
  { name: "Lumen & Co", mark: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z" },
  { name: "Parcelwise", mark: "M3 7 12 3l9 4v10l-9 4-9-4Z" },
  { name: "Driftwood", mark: "M3 15c3-4 6-4 9 0s6 4 9 0" },
  { name: "Oakline", mark: "M12 3v18M5 10l7-7 7 7" },
  { name: "Kitebird", mark: "M12 2 20 12 12 22 4 12Z" },
  { name: "Mosaic Health", mark: "M4 4h7v7H4Zm9 9h7v7h-7Z" },
  { name: "Northbeam", mark: "M4 20 12 4l8 16" },
];

export function Logos03() {
  return (
    <section class="bg-background py-16">
      <p class="px-6 text-center text-sm text-muted-foreground">
        Over 2,000 teams keep their projects on tempo
      </p>
      <Marquee
        duration={36}
        gap="3.5rem"
        pauseOnHover
        class="mx-auto mt-8 max-w-5xl [mask-image:linear-gradient(to_right,transparent,#000_15%,#000_85%,transparent)]"
      >
        <For each={LOGOS}>
          {(logo) => (
            <span class="flex items-center gap-2 text-muted-foreground/80">
              <svg
                viewBox="0 0 24 24"
                class="size-5"
                fill="none"
                stroke="currentColor"
                stroke-width="2.2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d={logo.mark} />
              </svg>
              <span class="text-lg font-semibold tracking-tight whitespace-nowrap">
                {logo.name}
              </span>
            </span>
          )}
        </For>
      </Marquee>
    </section>
  );
}
