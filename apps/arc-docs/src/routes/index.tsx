import { createFileRoute, Link } from "@tanstack/solid-router";
import BellIcon from "lucide-solid/icons/bell";
import CheckIcon from "lucide-solid/icons/check";
import GlobeIcon from "lucide-solid/icons/globe";
import {
  createEffect,
  createSignal,
  For,
  type JSX,
  Match,
  on,
  onCleanup,
  Switch as SwitchFlow,
} from "solid-js";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  CheckboxControl,
  CheckboxHiddenInput,
  CheckboxIndicator,
  CheckboxLabel,
  CheckboxRoot,
} from "@/components/ui/checkbox";
import { Field, FieldLabel } from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import {
  NumberInput,
  NumberInputControl,
  NumberInputDecrementTrigger,
  NumberInputIncrementTrigger,
  NumberInputInput,
  NumberInputLabel,
} from "@/components/ui/number-input";
import { SegmentGroup, SegmentGroupItem } from "@/components/ui/segment-group";
import {
  Slider,
  SliderControl,
  SliderLabel,
  SliderThumb,
  SliderValueText,
} from "@/components/ui/slider";
import {
  Switch,
  SwitchControl,
  SwitchHiddenInput,
  SwitchLabel,
  SwitchRoot,
  SwitchThumb,
} from "@/components/ui/switch";
import { toast } from "@/components/ui/toast";
import { CodeBlock } from "@/docs/preview";
import { catalog, catalogByCategory, installCommand, previewPath } from "@/docs/registry";
import { SiteFooter, SiteHeader } from "@/docs/site";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  component: LandingPage,
});

function LandingPage() {
  return (
    <div class="min-h-screen">
      <SiteHeader />
      <main>
        <Hero />
        <Anatomy />
        <HowItWorks />
        <ComponentIndex />
      </main>
      <SiteFooter />
    </div>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section class="mx-auto grid max-w-6xl items-center gap-12 px-6 pt-16 pb-20 *:min-w-0 lg:grid-cols-[1fr_26rem] lg:pt-24">
      <div class="max-w-xl">
        <h1 class="text-5xl leading-[1.02] font-semibold tracking-[-0.035em] text-balance sm:text-6xl">
          Components you copy, then own.
        </h1>
        <p class="mt-6 max-w-lg text-lg leading-relaxed text-pretty text-muted-foreground">
          Accessible SolidJS components built on Ark UI and Tailwind v4. Add one with the
          shadcn CLI and it lands in your codebase as plain source — every part exported,
          every class yours to change.
        </p>
        <CodeBlock code={installCommand("button")} class="mt-8 max-w-lg" />
        <div class="mt-4 flex flex-wrap gap-2">
          <Button
            size="lg"
            asChild={(p) => (
              <Link to="/docs/installation" {...p()}>
                Get started
              </Link>
            )}
          />
          <Button
            variant="outline"
            size="lg"
            asChild={(p) => (
              <Link to="/previews" {...p()}>
                Browse {catalog.length} components
              </Link>
            )}
          />
        </div>
      </div>
      <HeroPanel />
    </section>
  );
}

const intervalLabels: Record<string, string> = {
  "30s": "30 seconds",
  "1m": "minute",
  "5m": "5 minutes",
  "15m": "15 minutes",
};

/** A small, real settings form — everything in it is the library. */
function HeroPanel() {
  const [interval, setInterval] = createSignal<string | null>("1m");
  return (
    <Card class="w-full shadow-[0_1px_0_var(--border),0_24px_48px_-24px_oklch(20%_0.01_80/0.25)]">
      <CardHeader>
        <CardTitle>New monitor</CardTitle>
        <CardDescription>
          Checks your endpoint and alerts you when it goes down.
        </CardDescription>
      </CardHeader>
      <CardContent class="flex flex-col gap-5">
        <Field>
          <FieldLabel>URL</FieldLabel>
          <InputGroup>
            <InputGroupAddon>
              <GlobeIcon />
            </InputGroupAddon>
            <InputGroupInput value="api.example.com/health" />
          </InputGroup>
        </Field>
        <div class="flex flex-col gap-1.5">
          <span id="check-every" class="text-sm leading-none font-medium">
            Check every
          </span>
          <SegmentGroup
            aria-labelledby="check-every"
            value={interval()}
            onValueChange={(e) => setInterval(e.value)}
            class="w-full *:data-[slot=segment-group-item]:flex-1"
          >
            <SegmentGroupItem value="30s">30s</SegmentGroupItem>
            <SegmentGroupItem value="1m">1 min</SegmentGroupItem>
            <SegmentGroupItem value="5m">5 min</SegmentGroupItem>
            <SegmentGroupItem value="15m">15 min</SegmentGroupItem>
          </SegmentGroup>
        </div>
        <Slider defaultValue={[3]} min={1} max={10}>
          <div class="flex justify-between">
            <SliderLabel>Failures before alerting</SliderLabel>
            <SliderValueText />
          </div>
          <SliderControl>
            <SliderThumb index={0} />
          </SliderControl>
        </Slider>
        <Switch defaultChecked brand>
          <SwitchLabel>Notify me when it recovers</SwitchLabel>
        </Switch>
      </CardContent>
      <CardFooter class="justify-end gap-2">
        <Button variant="ghost">Cancel</Button>
        <Button
          variant="brand"
          onClick={() =>
            toast.success({
              title: "Monitor created",
              description: `Checking api.example.com every ${intervalLabels[interval() ?? "1m"]}.`,
            })
          }
        >
          <BellIcon />
          Create monitor
        </Button>
      </CardFooter>
    </Card>
  );
}

// ─── Anatomy ──────────────────────────────────────────────────────────────────

type DemoId = "checkbox" | "switch" | "slider" | "number-input";

const demos: { id: DemoId; label: string; code: string }[] = [
  {
    id: "checkbox",
    label: "Checkbox",
    code: `<CheckboxRoot>
  <CheckboxControl>
    <CheckboxIndicator>
      <CheckIcon />
    </CheckboxIndicator>
  </CheckboxControl>
  <CheckboxLabel>Weekly summary</CheckboxLabel>
  <CheckboxHiddenInput />
</CheckboxRoot>`,
  },
  {
    id: "switch",
    label: "Switch",
    code: `<SwitchRoot>
  <SwitchControl>
    <SwitchThumb />
  </SwitchControl>
  <SwitchLabel>Maintenance mode</SwitchLabel>
  <SwitchHiddenInput />
</SwitchRoot>`,
  },
  {
    id: "slider",
    label: "Slider",
    code: `<Slider defaultValue={[60]}>
  <SliderLabel>Volume</SliderLabel>
  <SliderValueText />
  <SliderControl>
    <SliderThumb index={0} />
  </SliderControl>
</Slider>`,
  },
  {
    id: "number-input",
    label: "Number input",
    code: `<NumberInput defaultValue="2" min={1}>
  <NumberInputLabel>Seats</NumberInputLabel>
  <NumberInputControl>
    <NumberInputDecrementTrigger />
    <NumberInputInput />
    <NumberInputIncrementTrigger />
  </NumberInputControl>
</NumberInput>`,
  },
];

function DemoStage(props: { id: DemoId }): JSX.Element {
  return (
    <SwitchFlow>
      <Match when={props.id === "checkbox"}>
        <CheckboxRoot defaultChecked>
          <CheckboxControl>
            <CheckboxIndicator>
              <CheckIcon />
            </CheckboxIndicator>
          </CheckboxControl>
          <CheckboxLabel>Weekly summary</CheckboxLabel>
          <CheckboxHiddenInput />
        </CheckboxRoot>
      </Match>
      <Match when={props.id === "switch"}>
        <SwitchRoot defaultChecked>
          <SwitchControl>
            <SwitchThumb />
          </SwitchControl>
          <SwitchLabel>Maintenance mode</SwitchLabel>
          <SwitchHiddenInput />
        </SwitchRoot>
      </Match>
      <Match when={props.id === "slider"}>
        <Slider defaultValue={[60]} class="w-64">
          <div class="flex justify-between">
            <SliderLabel>Volume</SliderLabel>
            <SliderValueText />
          </div>
          <SliderControl>
            <SliderThumb index={0} />
          </SliderControl>
        </Slider>
      </Match>
      <Match when={props.id === "number-input"}>
        <NumberInput defaultValue="2" min={1} class="w-48">
          <NumberInputLabel>Seats</NumberInputLabel>
          <NumberInputControl>
            <NumberInputDecrementTrigger class="border-r border-border" />
            <NumberInputInput class="text-center" />
            <NumberInputIncrementTrigger class="border-l border-border" />
          </NumberInputControl>
        </NumberInput>
      </Match>
    </SwitchFlow>
  );
}

interface SlotNode {
  slot: string;
  depth: number;
  el: HTMLElement;
}

/** Reads the rendered component's data-slot tree straight from the DOM. */
function scanSlots(root: HTMLElement): SlotNode[] {
  const nodes: SlotNode[] = [];
  for (const el of root.querySelectorAll<HTMLElement>("[data-slot]")) {
    let depth = 0;
    for (let p = el.parentElement; p && p !== root; p = p.parentElement) {
      if (p.hasAttribute("data-slot")) depth++;
    }
    nodes.push({ slot: el.dataset.slot!, depth, el });
  }
  return nodes;
}

function Anatomy() {
  const [demo, setDemo] = createSignal<DemoId>("checkbox");
  const [slots, setSlots] = createSignal<SlotNode[]>([]);
  const [active, setActive] = createSignal<HTMLElement | null>(null);
  let stage!: HTMLDivElement;

  createEffect(
    on(demo, () => {
      setActive(null);
      // Wait a frame so the newly selected component has rendered.
      const raf = requestAnimationFrame(() => setSlots(scanSlots(stage)));
      onCleanup(() => cancelAnimationFrame(raf));
    }),
  );

  createEffect(() => {
    const el = active();
    if (!el) return;
    el.setAttribute("data-anatomy-active", "");
    onCleanup(() => el.removeAttribute("data-anatomy-active"));
  });

  const current = () => demos.find((d) => d.id === demo())!;

  return (
    <section class="border-y border-border bg-muted/40">
      <div class="mx-auto max-w-6xl px-6 py-20">
        <div class="max-w-2xl">
          <h2 class="text-3xl font-semibold tracking-[-0.025em] text-balance">
            Every part is yours
          </h2>
          <p class="mt-3 text-pretty text-muted-foreground">
            Each component ships assembled, and every Ark part inside it is exported and
            styled on its own. Hover a part to find it — then rearrange, restyle or
            replace it.
          </p>
        </div>

        <SegmentGroup
          value={demo()}
          onValueChange={(e) => e.value && setDemo(e.value as DemoId)}
          class="mt-8 bg-background shadow-[inset_0_0_0_1px_var(--border)]"
          aria-label="Component"
        >
          <For each={demos}>
            {(d) => <SegmentGroupItem value={d.id}>{d.label}</SegmentGroupItem>}
          </For>
        </SegmentGroup>

        <div class="mt-4 grid overflow-hidden rounded-xl border border-border bg-background *:min-w-0 lg:grid-cols-[1fr_14rem_1.25fr]">
          <div
            ref={stage}
            class={cn(
              "grid min-h-40 place-items-center p-8 lg:min-h-56 lg:p-10",
              "[&_[data-slot]]:outline-1 [&_[data-slot]]:outline-offset-2 [&_[data-slot]]:outline-transparent [&_[data-slot]]:outline-dashed",
              "hover:[&_[data-slot]]:outline-border",
              "[&_[data-anatomy-active]]:outline-2! [&_[data-anatomy-active]]:outline-brand! [&_[data-anatomy-active]]:outline-solid!",
            )}
          >
            <DemoStage id={demo()} />
          </div>

          {/* oxlint-disable-next-line jsx-a11y/no-noninteractive-element-interactions -- clears the pointer highlight; the buttons inside do the same on blur */}
          <ul
            class="border-t border-border p-3 font-mono text-xs lg:border-t-0 lg:border-l"
            aria-label="Parts"
            onMouseLeave={() => setActive(null)}
          >
            <For each={slots()}>
              {(node) => (
                <li>
                  <button
                    type="button"
                    class={cn(
                      "w-full rounded-md py-1 pr-2 text-left text-muted-foreground transition-colors outline-none",
                      "hover:bg-muted hover:text-foreground focus-visible:bg-muted focus-visible:text-foreground",
                      active() === node.el && "bg-brand/10 text-brand",
                    )}
                    style={{ "padding-left": `${0.5 + node.depth * 0.875}rem` }}
                    onMouseEnter={() => setActive(node.el)}
                    onFocus={() => setActive(node.el)}
                    onBlur={() => setActive(null)}
                  >
                    {node.slot}
                  </button>
                </li>
              )}
            </For>
          </ul>

          <pre class="overflow-x-auto border-t border-border bg-muted/50 p-5 font-mono text-xs leading-relaxed lg:border-t-0 lg:border-l">
            <code>{current().code}</code>
          </pre>
        </div>
      </div>
    </section>
  );
}

// ─── How it works ─────────────────────────────────────────────────────────────

const steps: { title: string; body: string; code: string }[] = [
  {
    title: "Point the CLI at your app",
    body: "Add an @/ alias and a components.json so the CLI knows where files go.",
    code: `// components.json
{
  "tsx": true,
  "rsc": false,
  "tailwind": { "css": "src/index.css" },
  "aliases": {
    "ui": "@/components/ui",
    "utils": "@/lib/utils"
  }
}`,
  },
  {
    title: "Add a component",
    body: "The CLI copies the source, installs its packages, pulls in anything it depends on and merges its CSS.",
    code: `npx shadcn@latest add \\
  https://solid-arc.brimble.app/r/dialog.json

# src/components/ui/dialog/dialog.tsx
# src/components/ui/button/button.tsx
# src/lib/utils.ts`,
  },
  {
    title: "Change anything",
    body: "It's your code now. Edit the classes, add a variant, or compose the parts differently.",
    code: `// src/components/ui/button/button.tsx
variant: {
  default: "bg-foreground text-background",
  brand: "bg-brand text-brand-foreground",
  pill: "rounded-full bg-brand/10 text-brand",
},`,
  },
];

function HowItWorks() {
  return (
    <section class="mx-auto max-w-6xl px-6 py-20">
      <h2 class="text-3xl font-semibold tracking-[-0.025em]">
        Three steps from install to yours
      </h2>
      <ol class="mt-10 grid gap-10 *:min-w-0 lg:grid-cols-3 lg:gap-8">
        <For each={steps}>
          {(step, i) => (
            <li class="flex flex-col gap-4">
              <div class="flex items-baseline gap-3">
                <span class="text-sm font-semibold text-brand tabular-nums">
                  {i() + 1}
                </span>
                <div>
                  <h3 class="font-medium">{step.title}</h3>
                  <p class="mt-1 text-sm text-pretty text-muted-foreground">
                    {step.body}
                  </p>
                </div>
              </div>
              <pre class="overflow-x-auto rounded-lg border border-border bg-muted/50 p-4 font-mono text-xs leading-relaxed">
                <code>{step.code}</code>
              </pre>
            </li>
          )}
        </For>
      </ol>
      <p class="mt-10 text-sm text-muted-foreground">
        The full walkthrough is in{" "}
        <Link
          to="/docs/installation"
          class="font-medium text-foreground underline underline-offset-4"
        >
          Installation
        </Link>
        .
      </p>
    </section>
  );
}

// ─── Index ────────────────────────────────────────────────────────────────────

function ComponentIndex() {
  return (
    <section class="border-t border-border">
      <div class="mx-auto max-w-6xl px-6 py-20">
        <h2 class="text-3xl font-semibold tracking-[-0.025em]">
          {catalog.length} components, each with a live preview
        </h2>
        <div class="mt-10 columns-2 gap-8 sm:columns-3 lg:columns-4">
          <For each={catalogByCategory}>
            {(group) => (
              <div class="mb-8 break-inside-avoid">
                <h3 class="mb-2 text-sm font-medium">{group.label}</h3>
                <ul class="flex flex-col">
                  <For each={group.items}>
                    {(item) => (
                      <li>
                        <Link
                          to={previewPath(item.name)}
                          title={item.description}
                          class="block py-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
                        >
                          {item.title}
                        </Link>
                      </li>
                    )}
                  </For>
                </ul>
              </div>
            )}
          </For>
        </div>
      </div>
    </section>
  );
}
