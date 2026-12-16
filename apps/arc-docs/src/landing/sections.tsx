/** The landing page's smaller sections: the family counts, the install steps and the links to the other two sites. */
import { BLOCKS, PAGES } from "@solidui/blocks/catalog";
import chartRegistry from "@solidui/charts/src/registry.json";
import { EFFECTS } from "@solidui/effects/catalog";
import { SECTIONS } from "@solidui/site/config";
import { Link } from "@tanstack/solid-router";
import ArrowUpRightIcon from "lucide-solid/icons/arrow-up-right";
import { For, type JSX } from "solid-js";

import { Badge } from "@/components/ui/badge";
import { CodeBlock } from "@/docs/code";
import { catalog, registryUrl } from "@/docs/registry";

import { SectionHeading } from "./section";

const charts = chartRegistry.items.filter((item) => item.type === "registry:component");

// ─── Family counts ────────────────────────────────────────────────────────────

const cellClass =
  "group flex flex-col gap-1 border-dashed border-border px-4 py-6 transition-colors hover:bg-muted/50 sm:px-6";

function Count(props: { value: number; children: JSX.Element }) {
  return (
    <>
      <span class="text-4xl leading-none font-semibold tracking-[-0.03em] tabular-nums">
        {props.value}
      </span>
      <span class="text-sm text-pretty text-muted-foreground group-hover:text-foreground">
        {props.children}
      </span>
    </>
  );
}

/** What the family holds, each count a link to where it lives. */
export function FamilyCounts() {
  return (
    <div class="grid grid-cols-2 *:min-w-0 lg:grid-cols-4">
      <Link to="/components" class={`${cellClass} border-r border-b lg:border-b-0`}>
        <Count value={catalog.length}>components, each with live examples</Count>
      </Link>
      <a
        href={SECTIONS.charts.url}
        class={`${cellClass} border-b lg:border-r lg:border-b-0`}
      >
        <Count value={charts.length}>chart types on Apache ECharts</Count>
      </a>
      <a href={SECTIONS.blocks.url} class={`${cellClass} border-r`}>
        <Count value={BLOCKS.length}>page sections and {PAGES.length} full pages</Count>
      </a>
      <a href={SECTIONS.blocks.url} class={cellClass}>
        <Count value={EFFECTS.length}>effects: backgrounds, rails, reveals</Count>
      </a>
    </div>
  );
}

// ─── How it works ─────────────────────────────────────────────────────────────

// Written as constants so the build can highlight them: it reads a `code`
// that is a string in this file. The command holds the registry address,
// which is only known when the page runs, so it is shown plain.
const componentsJson = `// components.json
{
  "tsx": true,
  "rsc": false,
  "tailwind": { "css": "src/index.css" },
  "aliases": {
    "ui": "@/components/ui",
    "utils": "@/lib/utils"
  }
}`;

const addCommand = () => `npx shadcn@latest add \\
  ${registryUrl()}/dialog.json

# src/components/ui/dialog/dialog.tsx
# src/components/ui/button/button.tsx
# src/lib/utils.ts`;

const variants = `// components/ui/button/button.tsx
variant: {
  default: "bg-foreground …",
  brand: "bg-brand …",
  pill: "rounded-full bg-brand/10",
},`;

function Step(props: {
  number: number;
  title: string;
  body: string;
  children: JSX.Element;
}) {
  return (
    <li class="flex flex-col gap-4 border-dashed border-border p-4 not-first:border-t sm:p-6 lg:not-first:border-t-0 lg:not-first:border-l">
      <div class="flex items-baseline gap-3">
        <span class="font-mono text-sm text-brand tabular-nums">{props.number}</span>
        <div>
          <h3 class="font-medium">{props.title}</h3>
          <p class="mt-1 text-sm text-pretty text-muted-foreground">{props.body}</p>
        </div>
      </div>
      {props.children}
    </li>
  );
}

export function HowItWorks() {
  return (
    <>
      <SectionHeading title="Three steps from install to yours">
        <Link
          to="/docs/installation"
          class="text-sm font-medium underline underline-offset-4"
        >
          Read the full installation guide
        </Link>
      </SectionHeading>
      <ol class="grid border-t border-dashed border-border *:min-w-0 lg:grid-cols-3">
        <Step
          number={1}
          title="Point the CLI at your app"
          body="Add an @/ alias and a components.json so the CLI knows where files go."
        >
          <CodeBlock lang="json" code={componentsJson} class="mt-auto" />
        </Step>
        <Step
          number={2}
          title="Add a component"
          body="The CLI copies the source, installs its packages, pulls in anything it depends on and merges its CSS."
        >
          <CodeBlock lang="bash" code={addCommand()} class="mt-auto" />
        </Step>
        <Step
          number={3}
          title="Change anything"
          body="It is your code now. Edit the classes, add a variant, or compose the parts differently."
        >
          <CodeBlock lang="typescript" code={variants} class="mt-auto" />
        </Step>
      </ol>
    </>
  );
}

// ─── The other two sites ──────────────────────────────────────────────────────

const chartName = (title: string) => title.replace(/ Chart$/, "");

function Sister(props: {
  href: string;
  title: string;
  body: JSX.Element;
  items: string[];
  class?: string;
}) {
  return (
    <a
      href={props.href}
      class={`group flex flex-col gap-4 border-dashed border-border p-4 transition-colors hover:bg-muted/50 sm:p-6 ${props.class ?? ""}`}
    >
      <div class="flex items-center justify-between">
        <h3 class="text-2xl font-semibold tracking-[-0.02em]">{props.title}</h3>
        <ArrowUpRightIcon class="size-5 text-muted-foreground transition-colors group-hover:text-foreground" />
      </div>
      <p class="max-w-md text-pretty text-muted-foreground">{props.body}</p>
      <ul class="mt-auto flex flex-wrap gap-1.5 pt-2">
        <For each={props.items}>
          {(item) => (
            <li>
              <Badge variant="outline">{item}</Badge>
            </li>
          )}
        </For>
      </ul>
    </a>
  );
}

export function Sisters() {
  return (
    <>
      <SectionHeading
        title="Then build the page"
        lede="The same components go into the charts and the page sections, and both install the same way."
      />
      <div class="grid border-t border-dashed border-border *:min-w-0 lg:grid-cols-2">
        <Sister
          href={SECTIONS.charts.url}
          title="Charts"
          body={
            <>
              {charts.length} chart types on Apache ECharts, with fills, patterns, glow
              and hover states you compose from parts.
            </>
          }
          items={charts.map((chart) => chartName(chart.title))}
          class="border-b lg:border-r lg:border-b-0"
        />
        <Sister
          href={SECTIONS.blocks.url}
          title="Blocks"
          body={
            <>
              {BLOCKS.length} page sections, {PAGES.length} full landing pages and{" "}
              {EFFECTS.length} effects. Install a page and get every block it uses.
            </>
          }
          items={PAGES.map((page) => page.title.replace(/ Landing Page$/, ""))}
        />
      </div>
    </>
  );
}
