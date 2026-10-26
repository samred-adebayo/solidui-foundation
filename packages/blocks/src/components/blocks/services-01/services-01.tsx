/**
 * Services 01 — what a studio offers, as four numbered cards: an icon, a
 * title, a short description and the deliverables as tags. Cards lift and
 * pick up the brand colour on hover; the whole card is the link.
 *
 * Edit SERVICES for your own. Placeholder copy for a made-up studio, Lattice.
 */
import ArrowUpRight from "lucide-solid/icons/arrow-up-right";
import Bot from "lucide-solid/icons/bot";
import ChartLine from "lucide-solid/icons/chart-line";
import Plug from "lucide-solid/icons/plug";
import Workflow from "lucide-solid/icons/workflow";
import { For, type JSX } from "solid-js";
import { Dynamic } from "solid-js/web";

const SERVICES: Array<{
  title: string;
  description: string;
  icon: (props: { class?: string }) => JSX.Element;
  tags: string[];
}> = [
  {
    title: "Strategy sprints",
    description:
      "Two weeks to find the three workflows where AI pays for itself, with the numbers to prove it.",
    icon: Workflow,
    tags: ["Process audit", "ROI model", "Roadmap"],
  },
  {
    title: "Custom agents",
    description:
      "Agents designed around how your team actually works, with humans in the loop where it matters.",
    icon: Bot,
    tags: ["Support", "Sales ops", "Finance"],
  },
  {
    title: "Integrations",
    description:
      "Connected to the tools you already run on, with permissions scoped as tightly as a new hire's.",
    icon: Plug,
    tags: ["CRM", "Helpdesk", "ERP", "Data warehouse"],
  },
  {
    title: "Evaluation and ops",
    description:
      "Every agent ships with evals, dashboards and an on-call rota, so quality holds up after launch.",
    icon: ChartLine,
    tags: ["Evals", "Monitoring", "Monthly review"],
  },
];

export function Services01() {
  return (
    <section class="bg-background py-24">
      <div class="mx-auto max-w-7xl px-6">
        <div class="grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <h2 class="text-4xl font-semibold tracking-tight text-balance text-foreground sm:text-5xl">
            From first idea to agents in production
          </h2>
          <p class="text-base text-pretty text-muted-foreground">
            Bring us a process that eats your team's week. We'll take it from whiteboard
            to a running system, then stay to keep it sharp.
          </p>
        </div>

        <div class="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <For each={SERVICES}>
            {(service, i) => (
              <a
                href="#contact"
                class="group flex flex-col rounded-3xl border border-border bg-muted/40 p-6 transition duration-300 hover:-translate-y-1 hover:border-brand/40 hover:bg-background hover:shadow-xl focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none motion-reduce:hover:translate-y-0"
              >
                <div class="flex items-center justify-between">
                  <span class="flex size-11 items-center justify-center rounded-2xl bg-background text-foreground shadow-xs transition-colors group-hover:bg-brand group-hover:text-brand-foreground">
                    <Dynamic component={service.icon} class="size-5" />
                  </span>
                  <span class="font-mono text-xs text-muted-foreground">0{i() + 1}</span>
                </div>
                <h3 class="mt-10 flex items-center gap-1 text-lg font-semibold text-foreground">
                  {service.title}
                  <ArrowUpRight class="size-4 opacity-0 transition-opacity group-hover:opacity-100" />
                </h3>
                <p class="mt-2 text-sm text-pretty text-muted-foreground">
                  {service.description}
                </p>
                <ul class="mt-6 flex flex-wrap gap-1.5">
                  <For each={service.tags}>
                    {(tag) => (
                      <li class="rounded-full border border-border bg-background px-2.5 py-0.5 text-xs text-muted-foreground">
                        {tag}
                      </li>
                    )}
                  </For>
                </ul>
              </a>
            )}
          </For>
        </div>
      </div>
    </section>
  );
}
