/**
 * Features 03 — three rows that alternate text and a live visual: a shared
 * inbox, a response-time chart, and an automation rule. On large screens the
 * middle row puts its visual on the left; on small screens every row stacks
 * text first.
 *
 * The visuals are real components (badges, a bar chart, switches), not
 * screenshots. Placeholder copy and data for a made-up product.
 */
import Check from "lucide-solid/icons/check";
import { For, type JSX } from "solid-js";

import { WindowFrame } from "@/components/effects/window-frame";
import { EChartsBarChart } from "@/components/solid-charts/charts/bar-chart";
import type { ChartConfig } from "@/components/solid-charts/charts/bar-chart";
import { Badge } from "@/components/ui/badge";
import { Switch, SwitchLabel } from "@/components/ui/switch";

const CONVERSATIONS = [
  {
    name: "Maya Chen",
    preview: "Our export keeps timing out on large…",
    tag: "Bug",
    unread: true,
  },
  {
    name: "Tom Adeyemi",
    preview: "Can we move to annual billing?",
    tag: "Billing",
    unread: true,
  },
  { name: "Lena Ortiz", preview: "Thanks, that fixed it!", tag: "Solved", unread: false },
  {
    name: "Ravi Kumar",
    preview: "Is there an API for tags?",
    tag: "Question",
    unread: false,
  },
];

const RESPONSE = [
  { month: "May", minutes: 42 },
  { month: "Jun", minutes: 35 },
  { month: "Jul", minutes: 28 },
  { month: "Aug", minutes: 19 },
  { month: "Sep", minutes: 14 },
  { month: "Oct", minutes: 9 },
];

const CONFIG: ChartConfig = {
  minutes: {
    label: "First response (min)",
    colors: { light: ["oklch(0.5 0.134 242.749)"], dark: ["oklch(0.7 0.13 240)"] },
  },
};

function Row(props: {
  eyebrow: string;
  title: string;
  description: string;
  points: string[];
  flip?: boolean;
  children: JSX.Element;
}) {
  return (
    <div class="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <div classList={{ "lg:order-2": props.flip }}>
        <p class="text-sm font-medium text-brand">{props.eyebrow}</p>
        <h3 class="mt-3 text-2xl font-semibold tracking-tight text-balance text-foreground sm:text-3xl">
          {props.title}
        </h3>
        <p class="mt-4 text-base text-pretty text-muted-foreground">
          {props.description}
        </p>
        <ul class="mt-6 flex flex-col gap-2.5">
          <For each={props.points}>
            {(point) => (
              <li class="flex gap-2.5 text-sm text-foreground">
                <Check class="mt-0.5 size-4 shrink-0 text-brand" />
                {point}
              </li>
            )}
          </For>
        </ul>
      </div>
      <div classList={{ "lg:order-1": props.flip }}>{props.children}</div>
    </div>
  );
}

export function Features03() {
  return (
    <section class="bg-background py-24">
      <div class="mx-auto flex max-w-6xl flex-col gap-24 px-6">
        <Row
          eyebrow="Shared inbox"
          title="Every conversation, one queue"
          description="Email, chat and in-app messages land in one inbox, tagged and assigned before anyone opens them."
          points={[
            "Auto-tagging by topic and urgency",
            "Collision detection, so two people never reply",
            "Customer history beside every thread",
          ]}
        >
          <WindowFrame address="lantern.app/inbox">
            <div class="divide-y divide-border">
              <For each={CONVERSATIONS}>
                {(c) => (
                  <div class="flex items-center gap-3 px-4 py-3">
                    <span class="grid size-8 shrink-0 place-items-center rounded-full bg-muted text-xs font-semibold text-muted-foreground">
                      {c.name
                        .split(" ")
                        .map((part) => part[0])
                        .join("")}
                    </span>
                    <div class="min-w-0 flex-1">
                      <p class="flex items-center gap-2 text-sm font-medium text-foreground">
                        {c.name}
                        {c.unread && <span class="size-1.5 rounded-full bg-brand" />}
                      </p>
                      <p class="truncate text-xs text-muted-foreground">{c.preview}</p>
                    </div>
                    <Badge
                      variant={
                        c.tag === "Solved"
                          ? "success"
                          : c.tag === "Bug"
                            ? "destructive"
                            : "secondary"
                      }
                    >
                      {c.tag}
                    </Badge>
                  </div>
                )}
              </For>
            </div>
          </WindowFrame>
        </Row>

        <Row
          flip
          eyebrow="Reporting"
          title="Watch response times fall"
          description="See how fast your team answers, by channel and by person, and where the queue backs up."
          points={[
            "First-response and resolution times",
            "Weekly trends by team",
            "Exports to CSV or your warehouse",
          ]}
        >
          <div class="rounded-2xl border border-border bg-muted/30 p-6">
            <p class="text-sm text-muted-foreground">Median first response</p>
            <p class="mt-1 text-3xl font-semibold tracking-tight text-foreground">
              9 min <span class="text-sm font-medium text-success">−79% since May</span>
            </p>
            <div class="mt-4 h-52">
              <EChartsBarChart
                data={RESPONSE}
                config={CONFIG}
                xDataKey="month"
                class="h-full w-full"
              >
                <EChartsBarChart.Grid />
                <EChartsBarChart.XAxis dataKey="month" />
                <EChartsBarChart.Tooltip />
                <EChartsBarChart.Bar dataKey="minutes" />
              </EChartsBarChart>
            </div>
          </div>
        </Row>

        <Row
          eyebrow="Automations"
          title="Rules that do the busywork"
          description="Route, tag, escalate and follow up automatically, with plain-language rules anyone on the team can edit."
          points={[
            "When / if / then rules, no code",
            "Escalate on SLA risk",
            "Pause any rule with one switch",
          ]}
        >
          <div class="rounded-2xl border border-border bg-muted/30 p-6">
            <div class="flex flex-col gap-3">
              <For
                each={[
                  {
                    when: "Message mentions “refund”",
                    action: "Assign to Billing",
                    on: true,
                  },
                  { when: "No reply for 2 hours", action: "Escalate to lead", on: true },
                  {
                    when: "Customer is on Enterprise",
                    action: "Set priority to High",
                    on: false,
                  },
                ]}
              >
                {(rule) => (
                  <div class="flex items-center gap-4 rounded-xl border border-border bg-background p-4">
                    <div class="min-w-0 flex-1 text-sm">
                      <p class="text-muted-foreground">
                        <span class="font-medium text-foreground">When</span> {rule.when}
                      </p>
                      <p class="mt-1 text-muted-foreground">
                        <span class="font-medium text-foreground">Then</span>{" "}
                        {rule.action}
                      </p>
                    </div>
                    <Switch defaultChecked={rule.on}>
                      <SwitchLabel class="sr-only">Rule enabled</SwitchLabel>
                    </Switch>
                  </div>
                )}
              </For>
            </div>
          </div>
        </Row>
      </div>
    </section>
  );
}
