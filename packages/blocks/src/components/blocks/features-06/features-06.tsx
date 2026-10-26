/**
 * Features 06 — two alternating split rows: copy with a short checklist on one
 * side, a product view on a soft pastel card on the other.
 *
 *   - Timeline: a few weeks of phases as bars, a dashed "today" line and a
 *     launch milestone. Hover a bar for its dates.
 *   - Workload: each person's load per week as tinted cells, with the one
 *     over-booked week flagged.
 *
 * Both views are plain markup driven by the PHASES and LOAD data. Placeholder
 * copy for a made-up product, Tempo.
 */
import Check from "lucide-solid/icons/check";
import CircleAlert from "lucide-solid/icons/circle-alert";
import { For, type JSX } from "solid-js";

const TONES = {
  violet:
    "bg-[oklch(0.75_0.12_300/0.35)] text-[oklch(0.42_0.15_300)] dark:text-[oklch(0.9_0.06_300)]",
  peach:
    "bg-[oklch(0.8_0.12_50/0.4)] text-[oklch(0.45_0.13_45)] dark:text-[oklch(0.92_0.06_55)]",
  mint: "bg-[oklch(0.8_0.11_165/0.4)] text-[oklch(0.4_0.1_165)] dark:text-[oklch(0.92_0.06_165)]",
  sky: "bg-[oklch(0.78_0.1_240/0.35)] text-[oklch(0.42_0.12_245)] dark:text-[oklch(0.9_0.06_240)]",
} as const;

const WEEKS = ["Oct 6", "Oct 13", "Oct 20", "Oct 27", "Nov 3"];

/** Start and length in days, across the five weeks shown (35 days). */
const PHASES: Array<{
  name: string;
  start: number;
  days: number;
  tone: keyof typeof TONES;
  dates: string;
}> = [
  { name: "Research", start: 0, days: 8, tone: "sky", dates: "Oct 6 – Oct 14" },
  { name: "Design", start: 6, days: 11, tone: "violet", dates: "Oct 12 – Oct 23" },
  { name: "Build", start: 13, days: 14, tone: "mint", dates: "Oct 19 – Nov 2" },
  { name: "QA", start: 24, days: 6, tone: "peach", dates: "Oct 30 – Nov 5" },
];

const TODAY = 17;
const LAUNCH = 31;
const pct = (day: number) => `${(day / 35) * 100}%`;

function Timeline() {
  return (
    <div class="rounded-2xl border border-border bg-background p-4 pb-8 shadow-lg sm:p-5 sm:pb-9">
      <div class="flex items-center justify-between">
        <p class="text-sm font-semibold text-foreground">Website relaunch</p>
        <p class="text-xs text-muted-foreground">5 weeks</p>
      </div>
      <div class="mt-4 grid grid-cols-[4.5rem_1fr] gap-x-3 text-[11px]">
        <span />
        <div class="grid grid-cols-5 text-muted-foreground">
          <For each={WEEKS}>{(week) => <span>{week}</span>}</For>
        </div>
      </div>
      <div class="relative mt-2 grid grid-cols-[4.5rem_1fr] gap-x-3">
        <div class="flex flex-col">
          <For each={PHASES}>
            {(phase) => (
              <span class="flex h-10 items-center text-xs text-muted-foreground">
                {phase.name}
              </span>
            )}
          </For>
          <span class="flex h-10 items-center text-xs text-muted-foreground">Launch</span>
        </div>
        <div class="relative">
          {/* Week columns. */}
          <div aria-hidden="true" class="absolute inset-0 grid grid-cols-5">
            <For each={WEEKS}>
              {() => <span class="border-l border-dashed border-border" />}
            </For>
          </div>
          <For each={PHASES}>
            {(phase) => (
              <div class="relative h-10">
                <span
                  title={`${phase.name}: ${phase.dates}`}
                  class={`absolute top-2 flex h-6 items-center truncate rounded-full px-2.5 text-[11px] font-medium ${TONES[phase.tone]}`}
                  style={{ left: pct(phase.start), width: pct(phase.days) }}
                >
                  {phase.days} days
                </span>
              </div>
            )}
          </For>
          <div class="relative h-10">
            <span
              class="absolute top-3 size-4 -translate-x-1/2 rotate-45 rounded-[3px] bg-brand"
              style={{ left: pct(LAUNCH) }}
              title="Launch: Nov 6"
            />
          </div>
          {/* Today. */}
          <div
            aria-hidden="true"
            class="absolute top-0 bottom-0 border-l-2 border-dashed border-brand"
            style={{ left: pct(TODAY) }}
          >
            <span class="absolute -bottom-5 -translate-x-1/2 rounded-full bg-brand px-1.5 text-[10px] font-semibold text-brand-foreground">
              Today
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Hours booked per week, out of 40. */
const LOAD = [
  { name: "Ada Okafor", hours: [32, 38, 36, 30] },
  { name: "Leo Brandt", hours: [24, 30, 46, 34] },
  { name: "Mei Tanaka", hours: [36, 28, 32, 38] },
  { name: "Sam Iyer", hours: [18, 26, 30, 22] },
];

function loadClass(hours: number) {
  if (hours > 40) return "bg-destructive/15 text-destructive font-semibold";
  if (hours >= 34) return TONES.violet;
  if (hours >= 26) return TONES.sky;
  return TONES.mint;
}

function Workload() {
  return (
    <div class="rounded-2xl border border-border bg-background p-4 shadow-lg sm:p-5">
      <div class="flex items-center justify-between">
        <p class="text-sm font-semibold text-foreground">Team workload</p>
        <p class="text-xs text-muted-foreground">hours / week</p>
      </div>
      <div class="mt-4 grid grid-cols-[6rem_repeat(4,1fr)] gap-1.5 text-xs">
        <span />
        <For each={WEEKS.slice(0, 4)}>
          {(week) => (
            <span class="text-center text-[11px] text-muted-foreground">{week}</span>
          )}
        </For>
        <For each={LOAD}>
          {(person) => (
            <>
              <span class="flex items-center truncate text-muted-foreground">
                {person.name}
              </span>
              <For each={person.hours}>
                {(hours) => (
                  <span
                    class={`flex h-9 items-center justify-center gap-1 rounded-lg tabular-nums ${loadClass(hours)}`}
                  >
                    {hours > 40 && (
                      <CircleAlert class="size-3" aria-label="Over capacity" />
                    )}
                    {hours}
                  </span>
                )}
              </For>
            </>
          )}
        </For>
      </div>
      <p class="mt-4 flex items-center gap-2 rounded-lg bg-muted px-3 py-2 text-xs text-muted-foreground">
        <CircleAlert class="size-3.5 shrink-0 text-destructive" />
        Leo is over capacity the week of Oct 20. Move "QA plan" to Sam?
      </p>
    </div>
  );
}

const ROWS: Array<{
  eyebrow: string;
  title: string;
  description: string;
  points: string[];
  visual: () => JSX.Element;
  glow: string;
}> = [
  {
    eyebrow: "Timeline",
    title: "See the whole project at a glance",
    description:
      "Every phase on one line, with today marked and the launch date in view. Drag a phase and everything after it moves with it.",
    points: [
      "Dependencies that shift together",
      "Milestones the whole team can see",
      "Share a read-only link with clients",
    ],
    visual: Timeline,
    glow: "from-[oklch(0.82_0.1_300/0.5)] to-[oklch(0.86_0.1_240/0.4)]",
  },
  {
    eyebrow: "Workload",
    title: "Balance the team before anyone burns out",
    description:
      "Each person's week, in hours, next to everyone else's. Tempo flags the overbooked weeks and suggests who has room.",
    points: [
      "Capacity per person, per week",
      "Time off built into the plan",
      "One-click reassignments",
    ],
    visual: Workload,
    glow: "from-[oklch(0.86_0.11_50/0.5)] to-[oklch(0.86_0.1_165/0.4)]",
  },
];

export function Features06() {
  return (
    <section class="bg-background py-24">
      <div class="mx-auto max-w-6xl px-6">
        <div class="mx-auto max-w-2xl text-center">
          <span class="rounded-full border border-border px-3 py-1 text-xs font-medium text-muted-foreground">
            Features
          </span>
          <h2 class="mt-5 text-4xl font-semibold tracking-tight text-balance text-foreground sm:text-5xl">
            Everything your team needs to stay in step
          </h2>
        </div>

        <div class="mt-20 flex flex-col gap-24">
          <For each={ROWS}>
            {(row, i) => (
              <div class="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
                <div class={i() % 2 === 1 ? "lg:order-2" : ""}>
                  <p class="text-sm font-medium text-brand">{row.eyebrow}</p>
                  <h3 class="mt-3 text-3xl font-semibold tracking-tight text-foreground">
                    {row.title}
                  </h3>
                  <p class="mt-4 text-base text-pretty text-muted-foreground">
                    {row.description}
                  </p>
                  <ul class="mt-6 flex flex-col gap-3">
                    <For each={row.points}>
                      {(point) => (
                        <li class="flex items-center gap-3 text-sm text-foreground">
                          <span class="flex size-5 items-center justify-center rounded-full bg-brand/15 text-brand">
                            <Check class="size-3" stroke-width={3} />
                          </span>
                          {point}
                        </li>
                      )}
                    </For>
                  </ul>
                </div>
                <div
                  class={`relative rounded-3xl bg-gradient-to-br p-4 sm:p-8 ${row.glow}`}
                >
                  {row.visual()}
                </div>
              </div>
            )}
          </For>
        </div>
      </div>
    </section>
  );
}
