/**
 * Stats 02 — a row of very large numbers, each over a short label, split by
 * hairlines, under a one-line intro. The numbers count up the first time the
 * row scrolls into view (they render final on the server and under reduced
 * motion, so nothing is ever blank).
 *
 * Edit STATS for your own; `value` is what counts and `suffix` follows it.
 * Placeholder numbers for a made-up studio, Lattice.
 */
import { For, createSignal, onCleanup, onMount } from "solid-js";

const STATS = [
  { value: 140, suffix: "+", label: "agents running in production" },
  { value: 38, suffix: "%", label: "average cut in handling cost" },
  { value: 6, suffix: " wk", label: "median from kickoff to launch" },
  { value: 12, suffix: "k", label: "hours handed back to teams last year" },
];

export function Stats02() {
  let el!: HTMLDivElement;
  // 1 = final values; the count-up runs from 0 to 1.
  const [progress, setProgress] = createSignal(1);

  onMount(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const step = (now: number) => {
          const t = Math.min(1, (now - start) / 1400);
          setProgress(1 - (1 - t) ** 3);
          if (t < 1) frame = requestAnimationFrame(step);
        };
        setProgress(0);
        frame = requestAnimationFrame(step);
      },
      { threshold: 0.4 },
    );
    // Only count up when the row starts below the fold.
    if (el.getBoundingClientRect().top > window.innerHeight) observer.observe(el);
    onCleanup(() => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    });
  });

  return (
    <section class="bg-background py-24">
      <div class="mx-auto max-w-7xl px-6">
        <p class="max-w-md text-lg text-pretty text-muted-foreground">
          We only count what changes on a team's calendar. Here's the last two years.
        </p>
        <div
          ref={el}
          class="mt-12 grid grid-cols-1 border-t border-border sm:grid-cols-2 lg:grid-cols-4"
        >
          <For each={STATS}>
            {(stat, i) => (
              <div
                class={`border-b border-border py-8 sm:px-6 lg:border-b-0 ${i() % 2 === 0 ? "sm:pl-0" : "sm:border-l"} ${i() > 0 ? "lg:border-l lg:pl-6" : "lg:pl-0"}`}
              >
                <p class="text-6xl font-semibold tracking-tight text-foreground tabular-nums sm:text-7xl">
                  {Math.round(stat.value * progress())}
                  <span class="text-brand">{stat.suffix}</span>
                </p>
                <p class="mt-3 max-w-[14rem] text-sm text-muted-foreground">
                  {stat.label}
                </p>
              </div>
            )}
          </For>
        </div>
      </div>
    </section>
  );
}
