/**
 * Logos 02 — a railed logo row for a "blueprint" page: a short label on the
 * left, six wordmarks on the right, each set in its own type treatment so the
 * row reads as six different companies.
 *
 * The companies are invented; replace each entry with an SVG logo or keep the
 * text and change the classes. Sits between GuideRails like the sections
 * around it.
 */
import { For } from "solid-js";

import { GuideRails } from "@/components/effects/guide-rails";

const LOGOS = [
  { name: "Tidewater", class: "font-semibold tracking-tight" },
  { name: "kova", class: "font-mono lowercase" },
  { name: "Halden", class: "font-serif text-xl italic" },
  { name: "OPAL", class: "font-semibold tracking-[0.3em]" },
  { name: "meridian/", class: "font-mono" },
  { name: "Sorrel & Co", class: "font-serif text-xl" },
];

export function Logos02() {
  return (
    <section class="bg-background">
      <GuideRails>
        <div class="grid gap-8 px-6 py-12 md:grid-cols-[200px_1fr] md:items-center">
          <p class="text-sm text-muted-foreground">
            API teams at 2,300 companies design in Keystone
          </p>
          <ul class="grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-3 lg:grid-cols-6">
            <For each={LOGOS}>
              {(logo) => (
                <li class={`text-lg text-muted-foreground/80 ${logo.class}`}>
                  {logo.name}
                </li>
              )}
            </For>
          </ul>
        </div>
      </GuideRails>
    </section>
  );
}
