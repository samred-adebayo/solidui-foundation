/**
 * Hero 07 — copy and calls to action over a drifting fluid gradient, beside a
 * live week planner: day columns, timed events, a "now" line on today, and a
 * team availability strip.
 *
 * The planner is plain markup positioned from the data below, so changing an
 * event's `start`/`end` (in hours, 24h) moves it. Events fade in on load, one
 * after another; that motion lives in hero-07.css and stops under reduced
 * motion. Placeholder copy and schedule for a made-up product.
 */
import ArrowRight from "lucide-solid/icons/arrow-right";
import Plus from "lucide-solid/icons/plus";
import { For, Show } from "solid-js";

import { FluidGradient } from "@/components/effects/fluid-gradient";
import { WindowFrame } from "@/components/effects/window-frame";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import "./hero-07.css";

/** First and last hour shown, and the height of one hour in px. */
const FIRST_HOUR = 9;
const LAST_HOUR = 17;
const HOUR_PX = 44;

const DAYS = [
  { label: "Mon", date: 26 },
  { label: "Tue", date: 27 },
  { label: "Wed", date: 28, today: true },
  { label: "Thu", date: 29 },
  { label: "Fri", date: 30 },
];

type Tone = "brand" | "success" | "warning" | "neutral";

const EVENTS: Array<{
  day: number;
  start: number;
  end: number;
  title: string;
  tone: Tone;
}> = [
  { day: 0, start: 9.5, end: 10.5, title: "Sprint planning", tone: "brand" },
  { day: 0, start: 13, end: 14, title: "Design review", tone: "neutral" },
  { day: 1, start: 10, end: 11.5, title: "Customer call", tone: "success" },
  { day: 1, start: 14.5, end: 15.5, title: "1:1 with Priya", tone: "warning" },
  { day: 2, start: 9, end: 10, title: "Standup + triage", tone: "brand" },
  { day: 2, start: 12, end: 13.5, title: "Focus: pricing page", tone: "neutral" },
  { day: 2, start: 15, end: 16, title: "Hiring sync", tone: "success" },
  { day: 3, start: 11, end: 12, title: "Roadmap", tone: "brand" },
  { day: 3, start: 13.5, end: 15, title: "Workshop", tone: "warning" },
  { day: 4, start: 10, end: 11, title: "Retro", tone: "neutral" },
  { day: 4, start: 14, end: 16, title: "Launch prep", tone: "brand" },
];

const TONES: Record<Tone, string> = {
  brand: "border-brand bg-brand/12 text-brand",
  success: "border-success bg-success/12 text-success",
  warning: "border-warning bg-warning/15 text-warning",
  neutral: "border-foreground/30 bg-foreground/6 text-foreground",
};

/** Where "now" sits on today's column, in hours. */
const NOW = 11.35;

const TEAM = [
  { initials: "AK", free: [9, 11] },
  { initials: "PR", free: [13, 16] },
  { initials: "JL", free: [10, 12.5] },
  { initials: "MO", free: [14, 17] },
];

const hours = Array.from({ length: LAST_HOUR - FIRST_HOUR }, (_, i) => FIRST_HOUR + i);
const top = (hour: number) => (hour - FIRST_HOUR) * HOUR_PX;
const pct = (hour: number) => ((hour - FIRST_HOUR) / (LAST_HOUR - FIRST_HOUR)) * 100;
const clock = (hour: number) => {
  const h = Math.floor(hour);
  const m = Math.round((hour - h) * 60);
  return `${h}:${String(m).padStart(2, "0")}`;
};

export function Hero07() {
  return (
    <section class="relative isolate overflow-hidden bg-background">
      <FluidGradient
        class="opacity-70"
        colors={[
          "var(--brand)",
          "oklch(0.8 0.12 160)",
          "oklch(0.85 0.1 80)",
          "color-mix(in oklch, var(--brand) 35%, var(--background))",
        ]}
      />

      <div class="relative mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 lg:grid-cols-[0.9fr_1.1fr] lg:py-28">
        <div>
          <Badge variant="outline" class="rounded-full bg-background/60 backdrop-blur">
            Cadence for teams
          </Badge>
          <h1 class="mt-6 text-4xl font-semibold tracking-tight text-balance text-foreground sm:text-5xl lg:text-6xl lg:leading-[1.05]">
            A calendar that plans the week with you
          </h1>
          <p class="mt-6 max-w-lg text-base text-pretty text-muted-foreground sm:text-lg">
            Cadence finds the hours your team is actually free, protects focus time, and
            moves meetings out of the way when priorities change.
          </p>
          <div class="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button
              variant="brand"
              size="lg"
              class="h-11 px-5 text-base"
              asChild={(p) => <a href="#start" {...p()} />}
            >
              Plan your week
              <ArrowRight />
            </Button>
            <Button
              variant="outline"
              size="lg"
              class="h-11 bg-background/70 px-5 text-base backdrop-blur"
              asChild={(p) => <a href="#tour" {...p()} />}
            >
              Take the tour
            </Button>
          </div>
        </div>

        <WindowFrame address="cadence.app/week" class="bg-background/85 backdrop-blur">
          <div class="flex items-center justify-between gap-3 border-b border-border px-4 py-3">
            <div>
              <p class="text-sm font-semibold text-foreground">October 26 – 30</p>
              <p class="text-xs text-muted-foreground">11 events · 6h focus protected</p>
            </div>
            <div class="flex items-center gap-3">
              <div class="flex -space-x-2 max-sm:hidden">
                <For each={TEAM}>
                  {(person) => (
                    <span class="grid size-7 place-items-center rounded-full border-2 border-background bg-muted text-[10px] font-semibold text-muted-foreground">
                      {person.initials}
                    </span>
                  )}
                </For>
              </div>
              <Button variant="default" size="sm">
                <Plus />
                New event
              </Button>
            </div>
          </div>

          <div class="grid grid-cols-[2.75rem_repeat(5,minmax(0,1fr))] max-sm:grid-cols-[2.75rem_repeat(3,minmax(0,1fr))]">
            <div />
            <For each={DAYS}>
              {(day, i) => (
                <div
                  class="border-l border-border py-2 text-center text-xs"
                  classList={{ "max-sm:hidden": i() > 2 }}
                >
                  <span class="text-muted-foreground">{day.label} </span>
                  <span
                    class="inline-grid size-6 place-items-center rounded-full font-semibold"
                    classList={{
                      "bg-brand text-brand-foreground": !!day.today,
                      "text-foreground": !day.today,
                    }}
                  >
                    {day.date}
                  </span>
                </div>
              )}
            </For>

            <div class="relative" style={{ height: `${top(LAST_HOUR)}px` }}>
              <For each={hours}>
                {(hour) => (
                  <span
                    class="absolute right-2 -translate-y-1/2 text-[10px] text-muted-foreground tabular-nums"
                    style={{ top: `${top(hour)}px` }}
                  >
                    {hour}:00
                  </span>
                )}
              </For>
            </div>

            <For each={DAYS}>
              {(day, d) => (
                <div
                  class="relative border-t border-l border-border"
                  classList={{ "bg-brand/[0.03]": !!day.today, "max-sm:hidden": d() > 2 }}
                  style={{
                    height: `${top(LAST_HOUR)}px`,
                    "background-image": `linear-gradient(to bottom, var(--border) 1px, transparent 1px)`,
                    "background-size": `100% ${HOUR_PX}px`,
                  }}
                >
                  <For each={EVENTS.filter((event) => event.day === d())}>
                    {(event) => (
                      <div
                        class={`hero-07-event absolute inset-x-1 overflow-hidden rounded-md border-l-2 px-1.5 py-1 ${TONES[event.tone]}`}
                        style={{
                          top: `${top(event.start) + 1}px`,
                          height: `${(event.end - event.start) * HOUR_PX - 2}px`,
                          "animation-delay": `${EVENTS.indexOf(event) * 60}ms`,
                        }}
                      >
                        <p class="truncate text-[11px] leading-tight font-medium">
                          {event.title}
                        </p>
                        <p class="truncate text-[10px] leading-tight opacity-75">
                          {clock(event.start)} – {clock(event.end)}
                        </p>
                      </div>
                    )}
                  </For>

                  <Show when={day.today}>
                    <div
                      class="absolute inset-x-0 z-10 flex items-center"
                      style={{ top: `${top(NOW)}px` }}
                      aria-label={`Now, ${clock(NOW)}`}
                    >
                      <span class="-ml-1 size-2 rounded-full bg-destructive" />
                      <span class="h-px flex-1 bg-destructive" />
                    </div>
                  </Show>
                </div>
              )}
            </For>
          </div>

          <div class="border-t border-border px-4 py-3">
            <p class="text-xs font-medium text-muted-foreground">Team free today</p>
            <div class="mt-2 grid gap-1.5">
              <For each={TEAM}>
                {(person) => (
                  <div class="flex items-center gap-2">
                    <span class="w-6 text-[10px] font-semibold text-muted-foreground">
                      {person.initials}
                    </span>
                    <div class="relative h-1.5 flex-1 rounded-full bg-muted">
                      <span
                        class="absolute inset-y-0 rounded-full bg-success/70"
                        style={{
                          left: `${pct(person.free[0]!)}%`,
                          width: `${pct(person.free[1]!) - pct(person.free[0]!)}%`,
                        }}
                      />
                    </div>
                  </div>
                )}
              </For>
            </div>
          </div>
        </WindowFrame>
      </div>
    </section>
  );
}
