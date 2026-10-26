/**
 * Hero 10 — a soft, airy hero for a project tool: pastel glows bleed in from
 * the edges of a warm surface, a centred headline with a gradient phrase, a
 * rating line with stacked avatars, two calls to action, and the app itself
 * framed in a turning gradient ring.
 *
 * The app is live: tick a task and it's crossed off, the progress bar moves
 * and the count updates. Built from Arc's Checkbox and Progress. Placeholder
 * copy and tasks for a made-up product, Tempo.
 */
import CalendarRange from "lucide-solid/icons/calendar-range";
import Inbox from "lucide-solid/icons/inbox";
import ListChecks from "lucide-solid/icons/list-checks";
import Play from "lucide-solid/icons/play";
import Plus from "lucide-solid/icons/plus";
import Star from "lucide-solid/icons/star";
import { For, createSignal } from "solid-js";
import { createStore } from "solid-js/store";

import { GradientRing } from "@/components/effects/gradient-ring";
import { Button } from "@/components/ui/button";
import { Checkbox, CheckboxLabel } from "@/components/ui/checkbox";
import { Progress, ProgressRange, ProgressTrack } from "@/components/ui/progress";

/** Pastel tag colours, readable in both themes. */
export const TONES = {
  violet:
    "bg-[oklch(0.75_0.12_300/0.18)] text-[oklch(0.48_0.15_300)] dark:text-[oklch(0.82_0.1_300)]",
  peach:
    "bg-[oklch(0.8_0.12_50/0.22)] text-[oklch(0.5_0.13_45)] dark:text-[oklch(0.84_0.1_55)]",
  mint: "bg-[oklch(0.8_0.11_165/0.22)] text-[oklch(0.45_0.1_165)] dark:text-[oklch(0.84_0.1_165)]",
  sky: "bg-[oklch(0.78_0.1_240/0.2)] text-[oklch(0.47_0.12_245)] dark:text-[oklch(0.82_0.09_240)]",
} as const;

export type Tone = keyof typeof TONES;

/** A round initials avatar, ringed in the surface colour so stacks overlap cleanly. */
export function Initials(props: { name: string; tone: Tone; class?: string }) {
  return (
    <span
      class={`inline-flex size-7 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold ring-2 ring-background ${TONES[props.tone]} ${props.class ?? ""}`}
      title={props.name}
    >
      {props.name
        .split(" ")
        .map((part) => part[0])
        .join("")}
    </span>
  );
}

const PEOPLE: Array<{ name: string; tone: Tone }> = [
  { name: "Ada Okafor", tone: "violet" },
  { name: "Leo Brandt", tone: "peach" },
  { name: "Mei Tanaka", tone: "mint" },
  { name: "Sam Iyer", tone: "sky" },
];

type Task = {
  title: string;
  tag: string;
  tone: Tone;
  due: string;
  owner: number;
  done: boolean;
};

const TASKS: Task[] = [
  {
    title: "Finalise homepage wireframes",
    tag: "Design",
    tone: "violet",
    due: "Mon",
    owner: 0,
    done: true,
  },
  {
    title: "Write launch announcement",
    tag: "Copy",
    tone: "peach",
    due: "Tue",
    owner: 1,
    done: true,
  },
  {
    title: "Migrate pricing page to new CMS",
    tag: "Build",
    tone: "mint",
    due: "Wed",
    owner: 2,
    done: false,
  },
  {
    title: "Review accessibility audit",
    tag: "QA",
    tone: "sky",
    due: "Thu",
    owner: 3,
    done: false,
  },
  {
    title: "Prepare press kit",
    tag: "Copy",
    tone: "peach",
    due: "Fri",
    owner: 1,
    done: false,
  },
];

const PROJECTS: Array<{ name: string; tone: Tone }> = [
  { name: "Website relaunch", tone: "violet" },
  { name: "Mobile app 2.0", tone: "peach" },
  { name: "Brand refresh", tone: "mint" },
];

function AppMock() {
  const [tasks, setTasks] = createStore(TASKS.map((task) => ({ ...task })));
  const done = () => tasks.filter((task) => task.done).length;
  const [view, setView] = createSignal("List");

  return (
    <div class="flex overflow-hidden rounded-2xl bg-background text-left shadow-xl">
      <aside class="hidden w-52 shrink-0 flex-col gap-6 border-r border-border bg-muted/40 p-4 md:flex">
        <p class="flex items-center gap-2 text-sm font-semibold text-foreground">
          <span class="size-5 rounded-md bg-brand" />
          Acme Studio
        </p>
        <nav class="flex flex-col gap-0.5 text-sm text-muted-foreground" aria-label="App">
          <span class="flex items-center gap-2 rounded-lg px-2 py-1.5">
            <Inbox class="size-4" /> Inbox
            <span class="ml-auto rounded-full bg-brand px-1.5 text-[10px] font-semibold text-brand-foreground">
              3
            </span>
          </span>
          <span class="flex items-center gap-2 rounded-lg px-2 py-1.5">
            <ListChecks class="size-4" /> My tasks
          </span>
          <span class="flex items-center gap-2 rounded-lg px-2 py-1.5">
            <CalendarRange class="size-4" /> Timeline
          </span>
        </nav>
        <div>
          <p class="px-2 text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
            Projects
          </p>
          <ul class="mt-2 flex flex-col gap-0.5 text-sm">
            <For each={PROJECTS}>
              {(project, i) => (
                <li
                  class={`flex items-center gap-2 rounded-lg px-2 py-1.5 ${i() === 0 ? "bg-background font-medium text-foreground shadow-xs" : "text-muted-foreground"}`}
                >
                  <span class={`size-2.5 rounded-full ${TONES[project.tone]}`} />
                  {project.name}
                </li>
              )}
            </For>
          </ul>
        </div>
      </aside>

      <div class="min-w-0 flex-1 p-4 sm:p-6">
        <div class="flex flex-wrap items-center gap-3">
          <h3 class="text-lg font-semibold text-foreground">Website relaunch</h3>
          <span class="flex -space-x-2">
            <For each={PEOPLE}>
              {(person) => <Initials name={person.name} tone={person.tone} />}
            </For>
          </span>
          <Button size="sm" class="ml-auto rounded-full">
            <Plus /> Task
          </Button>
        </div>

        <div class="mt-4 flex flex-wrap items-center gap-4">
          <div
            class="flex rounded-full bg-muted p-0.5 text-xs"
            role="group"
            aria-label="View"
          >
            <For each={["List", "Board", "Timeline"]}>
              {(name) => (
                <button
                  type="button"
                  aria-pressed={view() === name}
                  onClick={() => setView(name)}
                  class={`rounded-full px-3 py-1 transition-colors ${view() === name ? "bg-background font-medium text-foreground shadow-xs" : "text-muted-foreground hover:text-foreground"}`}
                >
                  {name}
                </button>
              )}
            </For>
          </div>
          <div class="flex min-w-40 flex-1 items-center gap-3">
            <Progress
              value={(done() / tasks.length) * 100}
              class="flex-1"
              aria-label="Done"
            >
              <ProgressTrack>
                <ProgressRange />
              </ProgressTrack>
            </Progress>
            <span class="text-xs whitespace-nowrap text-muted-foreground tabular-nums">
              {done()} of {tasks.length} done
            </span>
          </div>
        </div>

        <p class="mt-6 text-xs font-medium text-muted-foreground">This week</p>
        <ul class="mt-2 divide-y divide-border rounded-xl border border-border">
          <For each={tasks}>
            {(task, i) => (
              <li class="flex items-center gap-3 px-3 py-2.5">
                <Checkbox
                  checked={task.done}
                  onCheckedChange={(details) =>
                    setTasks(i(), "done", details.checked === true)
                  }
                  class="min-w-0 flex-1"
                >
                  <CheckboxLabel
                    class={`truncate transition-colors ${task.done ? "text-muted-foreground line-through" : "text-foreground"}`}
                  >
                    {task.title}
                  </CheckboxLabel>
                </Checkbox>
                <span
                  class={`hidden rounded-full px-2 py-0.5 text-[11px] font-medium sm:inline ${TONES[task.tone]}`}
                >
                  {task.tag}
                </span>
                <span class="hidden w-8 text-xs text-muted-foreground sm:inline">
                  {task.due}
                </span>
                <Initials
                  name={PEOPLE[task.owner]!.name}
                  tone={PEOPLE[task.owner]!.tone}
                />
              </li>
            )}
          </For>
        </ul>
      </div>
    </div>
  );
}

export function Hero10() {
  return (
    <section class="relative isolate overflow-hidden bg-background pt-36 pb-24 sm:pt-44">
      {/* Pastel auras at the edges. */}
      <div
        aria-hidden="true"
        class="pointer-events-none absolute inset-0 -z-10 dark:opacity-50"
      >
        <div class="absolute -top-40 -left-32 size-[32rem] rounded-full bg-[oklch(0.8_0.12_300/0.35)] blur-3xl" />
        <div class="absolute -top-32 -right-40 size-[30rem] rounded-full bg-[oklch(0.85_0.11_50/0.35)] blur-3xl" />
        <div class="absolute top-[45%] left-1/2 h-80 w-[70%] -translate-x-1/2 rounded-full bg-[oklch(0.85_0.1_170/0.25)] blur-3xl" />
      </div>

      <div class="mx-auto max-w-6xl px-6 text-center">
        <div class="inline-flex items-center gap-3 rounded-full border border-border bg-background/70 py-1 pr-4 pl-1 text-sm text-muted-foreground backdrop-blur">
          <span class="flex -space-x-2">
            <For each={PEOPLE.slice(0, 3)}>
              {(person) => (
                <Initials name={person.name} tone={person.tone} class="size-6" />
              )}
            </For>
          </span>
          <span
            class="flex items-center gap-0.5 text-[oklch(0.75_0.15_75)]"
            aria-hidden="true"
          >
            <For each={[0, 1, 2, 3, 4]}>
              {() => <Star class="size-3.5 fill-current" />}
            </For>
          </span>
          <span>
            <span class="font-medium text-foreground">4.9</span> from 2,000+ teams
          </span>
        </div>

        <h1 class="mx-auto mt-8 max-w-3xl text-5xl leading-[1.05] font-semibold tracking-tight text-balance text-foreground sm:text-7xl">
          Projects that keep{" "}
          <span class="bg-gradient-to-r from-brand via-[oklch(0.68_0.17_350)] to-[oklch(0.72_0.15_55)] bg-clip-text pb-1 text-transparent">
            their tempo
          </span>
        </h1>
        <p class="mx-auto mt-6 max-w-xl text-lg text-pretty text-muted-foreground">
          Plans, tasks and timelines in one calm place, so your team always knows what's
          next and nobody has to ask for a status update.
        </p>
        <div class="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Button
            size="lg"
            class="h-12 rounded-full px-6 text-base"
            asChild={(p) => <a href="#start" {...p()} />}
          >
            Start free
          </Button>
          <Button
            variant="outline"
            size="lg"
            class="h-12 rounded-full bg-background/60 px-6 text-base backdrop-blur"
            asChild={(p) => <a href="#tour" {...p()} />}
          >
            <Play class="fill-current" /> Watch the tour
          </Button>
        </div>

        <GradientRing class="mx-auto mt-16 max-w-5xl rounded-3xl" width={3}>
          <div class="p-1.5 sm:p-2">
            <AppMock />
          </div>
        </GradientRing>
      </div>
    </section>
  );
}
