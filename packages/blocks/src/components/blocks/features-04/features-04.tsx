/**
 * Features 04 — a railed feature grid for a "blueprint" page: an intro whose
 * heading reveals word by word, then six features in a 3×2 grid split by
 * dashed lines, each with a small live illustration above its copy.
 *
 * The illustrations are real components: a schema tree, a mock-server switch,
 * an environment switcher that changes the base URL, a contract diff, an auth
 * token, and a request timing waterfall. Placeholder copy for a made-up
 * product, Keystone.
 */
import Copy from "lucide-solid/icons/copy";
import { For, type JSX, createSignal } from "solid-js";

import { GuideRails } from "@/components/effects/guide-rails";
import { PatternBackground } from "@/components/effects/pattern-background";
import { TextReveal } from "@/components/effects/text-reveal";
import { SegmentGroup, SegmentGroupItem } from "@/components/ui/segment-group";
import { Switch, SwitchLabel } from "@/components/ui/switch";

/** A feature's illustration area: a dotted panel with the visual centred in it. */
function Stage(props: { children: JSX.Element }) {
  return (
    <div class="relative flex h-44 items-center justify-center overflow-hidden rounded-xl border border-dashed border-border bg-muted/30 p-4">
      <PatternBackground
        variant="dots"
        size={14}
        fade="none"
        class="text-foreground/10"
      />
      <div class="relative w-full max-w-[16rem]">{props.children}</div>
    </div>
  );
}

function SchemaTree() {
  const fields = [
    ["id", "string"],
    ["amount", "integer"],
    ["currency", "enum"],
    ["customer", "ref Customer"],
  ];
  return (
    <div class="rounded-lg border border-border bg-background p-3 font-mono text-[11px] shadow-xs">
      <p class="font-semibold text-foreground">Charge</p>
      <For each={fields}>
        {([name, type]) => (
          <p class="mt-1 flex justify-between border-l border-dashed border-border pl-3 text-muted-foreground">
            <span class="text-foreground">{name}</span>
            <span class="text-brand">{type}</span>
          </p>
        )}
      </For>
    </div>
  );
}

function MockServer() {
  return (
    <div class="flex flex-col gap-3 rounded-lg border border-border bg-background p-3 shadow-xs">
      <Switch defaultChecked>
        <SwitchLabel>Mock server</SwitchLabel>
      </Switch>
      <p class="truncate rounded-md bg-muted px-2 py-1 font-mono text-[11px] text-muted-foreground">
        mock.keystone.dev/payments
      </p>
    </div>
  );
}

const BASE_URLS: Record<string, string> = {
  dev: "http://localhost:4000",
  staging: "https://staging.api.acme.io",
  prod: "https://api.acme.io",
};

function Environments() {
  const [env, setEnv] = createSignal("staging");
  return (
    <div class="flex flex-col gap-3 rounded-lg border border-border bg-background p-3 shadow-xs">
      <SegmentGroup
        value={env()}
        onValueChange={(details) => setEnv(details.value ?? "staging")}
      >
        <SegmentGroupItem value="dev">Dev</SegmentGroupItem>
        <SegmentGroupItem value="staging">Staging</SegmentGroupItem>
        <SegmentGroupItem value="prod">Prod</SegmentGroupItem>
      </SegmentGroup>
      <p class="truncate font-mono text-[11px] text-muted-foreground">
        base: <span class="text-foreground">{BASE_URLS[env()]}</span>
      </p>
    </div>
  );
}

function ContractDiff() {
  return (
    <div class="overflow-hidden rounded-lg border border-border bg-background font-mono text-[11px] shadow-xs">
      <p class="border-b border-border px-3 py-1.5 text-muted-foreground">openapi.yaml</p>
      <p class="bg-destructive/10 px-3 py-1 text-destructive">− amount: integer</p>
      <p class="bg-success/10 px-3 py-1 text-success">+ amount: string</p>
      <p class="px-3 py-1.5 text-warning">1 breaking change found</p>
    </div>
  );
}

function AuthToken() {
  return (
    <div class="rounded-lg border border-border bg-background p-3 shadow-xs">
      <p class="text-[11px] text-muted-foreground">Authorization</p>
      <div class="mt-1.5 flex items-center gap-2 rounded-md bg-muted px-2 py-1.5 font-mono text-[11px]">
        <span class="truncate text-foreground">Bearer sk_test_••••4f2a</span>
        <Copy class="ml-auto size-3 shrink-0 text-muted-foreground" />
      </div>
      <p class="mt-1.5 text-[11px] text-success">Refreshes in 58 min</p>
    </div>
  );
}

function Waterfall() {
  const phases = [
    { name: "DNS", start: 0, width: 12 },
    { name: "TLS", start: 12, width: 18 },
    { name: "Server", start: 30, width: 52 },
    { name: "Transfer", start: 82, width: 18 },
  ];
  return (
    <div class="rounded-lg border border-border bg-background p-3 shadow-xs">
      <For each={phases}>
        {(phase) => (
          <div class="mt-1.5 grid grid-cols-[56px_1fr] items-center gap-2 first:mt-0">
            <span class="font-mono text-[10px] text-muted-foreground">{phase.name}</span>
            <span class="relative h-2 rounded-full bg-muted">
              <span
                class="absolute inset-y-0 rounded-full bg-brand/70"
                style={{ left: `${phase.start}%`, width: `${phase.width}%` }}
              />
            </span>
          </div>
        )}
      </For>
      <p class="mt-2 text-right font-mono text-[10px] text-muted-foreground">
        84 ms total
      </p>
    </div>
  );
}

const FEATURES: Array<{ title: string; description: string; visual: () => JSX.Element }> =
  [
    {
      title: "Schema first",
      description:
        "Model resources and their fields once. Requests, docs and mocks all read from it.",
      visual: SchemaTree,
    },
    {
      title: "Mocks in one switch",
      description:
        "Turn on a mock server from the schema and hand the URL to the frontend today.",
      visual: MockServer,
    },
    {
      title: "Every environment, one request",
      description:
        "Switch between dev, staging and prod without rewriting a single header.",
      visual: Environments,
    },
    {
      title: "Contracts that catch drift",
      description:
        "Every change is diffed against the published contract before it can break a client.",
      visual: ContractDiff,
    },
    {
      title: "Auth that keeps itself fresh",
      description:
        "Tokens refresh on their own, and secrets stay masked in shared workspaces.",
      visual: AuthToken,
    },
    {
      title: "Every call, on a timeline",
      description:
        "See where the time goes, from DNS to the last byte, for any request in history.",
      visual: Waterfall,
    },
  ];

/**
 * Dashed dividers between grid cells: a right border on every cell but the
 * last in its row, a bottom border on every row but the last. Set explicitly
 * per breakpoint (1, 2 and 3 columns) so no two rules compete for one edge.
 */
function cellBorders(i: number, count: number): string {
  return [
    i < count - 1 ? "border-b" : "border-b-0",
    i % 2 === 0 ? "sm:border-r" : "sm:border-r-0",
    i < count - 2 ? "sm:border-b" : "sm:border-b-0",
    i % 3 !== 2 ? "lg:border-r" : "lg:border-r-0",
    i < count - 3 ? "lg:border-b" : "lg:border-b-0",
  ].join(" ");
}

export function Features04() {
  return (
    <section class="bg-background">
      <GuideRails>
        <div class="px-6 pt-20 pb-12">
          <span class="rounded-md bg-brand/10 px-2 py-0.5 text-xs font-medium text-brand">
            Workbench
          </span>
          <h2 class="mt-4 max-w-3xl text-4xl leading-tight font-semibold tracking-tight text-foreground sm:text-5xl">
            <TextReveal
              text={[
                { text: "Every endpoint, designed" },
                {
                  text: "before it's built.",
                  class: "font-serif font-normal italic text-brand",
                },
              ]}
            />
          </h2>
          <p class="mt-5 max-w-xl text-base text-pretty text-muted-foreground">
            Your API exists as a contract before it exists as code, so frontend, backend
            and docs work from the same thing on day one.
          </p>
        </div>
        <div class="grid border-t border-dashed border-border sm:grid-cols-2 lg:grid-cols-3">
          <For each={FEATURES}>
            {(feature, i) => (
              <div
                class={`border-dashed border-border p-6 ${cellBorders(i(), FEATURES.length)}`}
              >
                <Stage>{feature.visual()}</Stage>
                <h3 class="mt-5 text-base font-semibold text-foreground">
                  {feature.title}
                </h3>
                <p class="mt-1.5 text-sm text-pretty text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            )}
          </For>
        </div>
      </GuideRails>
    </section>
  );
}
