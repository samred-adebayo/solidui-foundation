import { createFileRoute } from "@tanstack/solid-router";
import ActivityIcon from "lucide-solid/icons/activity";
import ArrowUpRightIcon from "lucide-solid/icons/arrow-up-right";
import ClockIcon from "lucide-solid/icons/clock";
import GlobeIcon from "lucide-solid/icons/globe";
import { For } from "solid-js";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Example, PreviewPage } from "@/docs/preview";

export const Route = createFileRoute("/components/card")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <PreviewPage
      name="card"
      intro={
        <>
          Surface container with optional header, content, and footer. The header
          auto-flips between 1- and 2-column based on whether you include a CardAction.
        </>
      }
    >
      {/* ── Full card ─────────────────────────────────────────────────────── */}
      <Example fill title="Full">
        <Card class="max-w-sm">
          <CardHeader>
            <CardTitle>API Health Monitor</CardTitle>
            <CardDescription>Tracking 12 endpoints across 3 regions.</CardDescription>
            <CardAction>
              <Button variant="outline" size="sm">
                Edit
              </Button>
            </CardAction>
          </CardHeader>
          <CardContent>
            <div class="flex flex-col gap-2 text-sm">
              <div class="flex justify-between">
                <span class="text-muted-foreground">Uptime (30d)</span>
                <span class="font-medium tabular-nums">99.94%</span>
              </div>
              <div class="flex justify-between">
                <span class="text-muted-foreground">Avg response</span>
                <span class="font-medium tabular-nums">142 ms</span>
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <Button class="w-full" variant="outline">
              View incidents
            </Button>
          </CardFooter>
        </Card>
      </Example>

      {/* ── Title + action only ───────────────────────────────────────────── */}
      <Example
        fill
        title="Header-only with action"
        description="No description → header collapses to a single row, action stays right-aligned."
      >
        <Card class="max-w-sm">
          <CardHeader>
            <CardTitle>Webhook secret</CardTitle>
            <CardAction>
              <Button variant="ghost" size="sm">
                Rotate
              </Button>
            </CardAction>
          </CardHeader>
          <CardContent>
            <code class="block rounded-md bg-muted px-2 py-1 text-xs">
              whsec_••••••••••a9c2
            </code>
          </CardContent>
        </Card>
      </Example>

      {/* ── Small size ────────────────────────────────────────────────────── */}
      <Example
        fill
        title="Small size"
        description="Tighter padding + smaller title. Useful in dashboards / grid layouts."
      >
        <div class="grid max-w-md grid-cols-2 gap-3">
          <Card size="sm">
            <CardHeader>
              <CardTitle>Up</CardTitle>
              <CardAction>
                <ActivityIcon class="size-4 text-muted-foreground" />
              </CardAction>
            </CardHeader>
            <CardContent>
              <p class="text-2xl font-semibold tabular-nums">11</p>
              <p class="text-xs text-muted-foreground">of 12 monitors</p>
            </CardContent>
          </Card>
          <Card size="sm">
            <CardHeader>
              <CardTitle>Avg latency</CardTitle>
              <CardAction>
                <ClockIcon class="size-4 text-muted-foreground" />
              </CardAction>
            </CardHeader>
            <CardContent>
              <p class="text-2xl font-semibold tabular-nums">187 ms</p>
              <p class="text-xs text-muted-foreground">last 24 hours</p>
            </CardContent>
          </Card>
        </div>
      </Example>

      {/* ── Image card ────────────────────────────────────────────────────── */}
      <Example
        fill
        title="With image"
        description="An <img /> as the first child auto-rounds to the top corners and removes Card's top padding."
      >
        <Card class="max-w-sm">
          <img
            src="https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=800&q=60"
            alt="Laptop on desk"
            class="aspect-video w-full object-cover"
          />
          <CardHeader>
            <CardTitle>New monitor setup</CardTitle>
            <CardDescription>
              Walk through the basics of adding your first monitor.
            </CardDescription>
          </CardHeader>
          <CardFooter>
            <Button variant="outline" class="w-full gap-1">
              Read guide
              <ArrowUpRightIcon class="size-4" />
            </Button>
          </CardFooter>
        </Card>
      </Example>

      {/* ── List of cards ─────────────────────────────────────────────────── */}
      <Example
        fill
        title="In a list"
        description="Cards stacked as a list of monitors, as a dashboard would show them."
      >
        <div class="flex max-w-md flex-col gap-2">
          <For
            each={[
              { name: "api.example.com/health", status: "up", latency: "94 ms" },
              {
                name: "auth.example.com/ping",
                status: "up",
                latency: "112 ms",
              },
              {
                name: "billing.example.com/v2/status",
                status: "down",
                latency: "—",
              },
            ]}
          >
            {(m) => (
              <Card size="sm">
                <CardHeader>
                  <CardTitle class="flex items-center gap-2">
                    <GlobeIcon class="size-4 text-muted-foreground" />
                    {m.name}
                  </CardTitle>
                  <CardAction>
                    <Badge variant={m.status === "up" ? "success" : "destructive"}>
                      {m.status}
                    </Badge>
                  </CardAction>
                </CardHeader>
                <CardContent>
                  <p class="text-xs text-muted-foreground tabular-nums">
                    Latency · {m.latency}
                  </p>
                </CardContent>
              </Card>
            )}
          </For>
        </div>
      </Example>
    </PreviewPage>
  );
}
