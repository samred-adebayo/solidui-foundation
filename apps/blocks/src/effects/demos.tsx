/**
 * The demo, props and usage code for each effect, keyed by its catalog name.
 * The effect pages and the effects index draw from this.
 */
import { DitherBackground } from "@solidui/effects/dither-background";
import { FluidGradient } from "@solidui/effects/fluid-gradient";
import { GradientRing } from "@solidui/effects/gradient-ring";
import { GrainGradient } from "@solidui/effects/grain-gradient";
import { GuideRails } from "@solidui/effects/guide-rails";
import { Marquee } from "@solidui/effects/marquee";
import { OrbitDiagram } from "@solidui/effects/orbit-diagram";
import { PatternBackground } from "@solidui/effects/pattern-background";
import { Ruler } from "@solidui/effects/ruler";
import { ShimmerText } from "@solidui/effects/shimmer-text";
import { Spotlight } from "@solidui/effects/spotlight";
import { surfaceButton, surfaceButtonOutline } from "@solidui/effects/surface-button";
import { type TerminalLine, TerminalSession } from "@solidui/effects/terminal-session";
import { TextReveal } from "@solidui/effects/text-reveal";
import { WindowFrame } from "@solidui/effects/window-frame";
import { WordRotator } from "@solidui/effects/word-rotator";
import { Button } from "@solidui/ui/button";
import { cn } from "@solidui/ui/lib/utils";
import { type Accessor, For, type JSX, createEffect, createMemo, on } from "solid-js";

import {
  ditherProps,
  fluidProps,
  grainProps,
  marqueeProps,
  orbitProps,
  patternProps,
  railsProps,
  revealProps,
  ringProps,
  rotatorProps,
  rulerProps,
  shimmerProps,
  spotlightProps,
  terminalProps,
  windowProps,
} from "./props";
import { type EffectDemo, type PropDoc, type Values, attrs } from "./shared";

type Size = "tile" | "stage";

/* ------------------------------------------------------------------ parts */

/** Where a content effect sits in the demo box: centred, with less room on a tile. */
function Centered(props: { size: Size; class?: string; children: JSX.Element }) {
  return (
    <div
      class={cn(
        "flex h-full w-full items-center justify-center",
        props.size === "tile" ? "p-4" : "p-6",
        props.class,
      )}
    >
      {props.children}
    </div>
  );
}

/** Content laid over an effect that fills the demo box. */
function Over(props: { children: JSX.Element }) {
  return (
    <div class="absolute inset-0 flex flex-col items-center justify-center gap-2 p-6 text-center">
      {props.children}
    </div>
  );
}

/**
 * Builds its children again whenever `key` changes. For the props an effect
 * reads once, when it mounts, and to replay an effect that plays on mount.
 */
function Remount(props: { key: string; children: JSX.Element }) {
  return (
    // For keeps an item whose value is unchanged and builds a new one otherwise.
    <For each={[props.key]}>{() => props.children}</For>
  );
}

/** `attrs`, one per line, for a tag whose props are already written one per line. */
function attrLines(values: Values, props: PropDoc[], indent = "  "): string {
  return attrs(values, props)
    .split(" ")
    .filter(Boolean)
    .map((attr) => `\n${indent}${attr}`)
    .join("");
}

/** A list of strings as it is written in code: `["a", "b"]`. */
function list(items: string[]): string {
  return `[${items.map((item) => `"${item}"`).join(", ")}]`;
}

/* ------------------------------------------------------- what the demos show */

const PRODUCTS = ["Fernway", "Tidewell", "Coppice", "Larkspur", "Quillon", "Emberline"];

const FLUID_COLORS = ["oklch(0.6 0.2 300)", "oklch(0.72 0.18 350)", "oklch(0.8 0.14 70)"];

const INBOX = [
  { initials: "AM", from: "Ada Moreno", subject: "Quarterly numbers are in", at: "9:24" },
  {
    initials: "JP",
    from: "Jun Park",
    subject: "Notes from the design review",
    at: "8:51",
  },
  {
    initials: "PN",
    from: "Priya Nair",
    subject: "Invoice 1042 has been paid",
    at: "Mon",
  },
];

/** Where the ruler goes in its parent, for each orientation. */
const rulerEdge = (values: Values) =>
  values.orientation === "vertical" ? "inset-y-0 left-0" : "inset-x-0 top-0";

const RAILS_INNER = "w-4/5 max-w-md";

const REVEAL_TEXT = "Write it once, then watch every word fall into place.";

function TextRevealDemo(props: { values: Accessor<Values>; size: Size }) {
  let line!: HTMLParagraphElement;
  const key = createMemo(() => `${props.values().by}:${props.values().stagger}`);

  // Left out while the control is at 45, so that letter mode falls back to its
  // own default of 25, exactly as the printed code (which omits it) would.
  const stagger = () => {
    const value = props.values().stagger as number;
    return value === 45 ? undefined : value;
  };

  // TextReveal plays only when it scrolls into view. After a control changes,
  // the fresh copy is already in view, so hide it and reveal it by hand.
  createEffect(
    on(
      key,
      () => {
        const el = line.querySelector<HTMLElement>('[data-slot="text-reveal"]');
        if (!el) return;
        el.dataset.armed = "";
        // Settle the hidden state before revealing, or nothing transitions.
        el.getBoundingClientRect();
        el.dataset.revealed = "";
      },
      { defer: true },
    ),
  );

  return (
    <Centered size={props.size}>
      <p
        ref={line}
        class={cn(
          "text-center font-semibold tracking-tight text-balance text-foreground",
          props.size === "tile" ? "text-base" : "max-w-xl text-2xl sm:text-3xl",
        )}
      >
        <Remount key={key()}>
          <TextReveal
            text={REVEAL_TEXT}
            by={props.values().by as "word" | "letter"}
            stagger={stagger()}
          />
        </Remount>
      </p>
    </Centered>
  );
}

const SESSION: TerminalLine[] = [
  { kind: "cmd", text: "npx shadcn@latest add https://example.com/r/hero-01.json" },
  { kind: "dim", text: "Resolving registry item…" },
  { kind: "ok", text: "Created src/blocks/hero-01.tsx" },
  { kind: "ok", text: "Installed 2 dependencies" },
  { kind: "out", text: "Done in 1.8s" },
];

const ROTATOR_WORDS = ["missed deadlines", "status meetings", "lost files", "busywork"];

const GRAIN_COLORS = [
  "oklch(0.72 0.12 60)",
  "oklch(0.58 0.13 35)",
  "oklch(0.52 0.08 130)",
];
const GRAIN_BASE = "oklch(0.28 0.04 50)";

/* ------------------------------------------------------------------ demos */

export const DEMOS: Record<string, EffectDemo> = {
  "pattern-background": {
    imports: ["PatternBackground"],
    props: patternProps,
    demo: (values) => (
      <PatternBackground
        variant={values().variant as "dots" | "grid"}
        size={values().size as number}
        fade={values().fade as "radial" | "top" | "none"}
        class="text-foreground/30"
      />
    ),
    code: (values) => `<section class="relative">
  <PatternBackground${attrs(values, patternProps)} class="text-foreground/30" />
  …
</section>`,
  },

  spotlight: {
    imports: ["Spotlight"],
    props: spotlightProps,
    // Spotlight listens on its parent, so it goes inside the box-filling layer.
    demo: (values, size) => (
      <Over>
        <Spotlight
          size={size === "tile" ? 240 : (values().size as number)}
          strength={values().strength as number}
        />
        <p
          class={cn(
            "relative font-semibold tracking-tight text-foreground",
            size === "tile" ? "text-sm" : "text-2xl sm:text-3xl",
          )}
        >
          Follow the pointer
        </p>
        {size === "stage" && (
          <p class="relative max-w-sm text-sm text-pretty text-muted-foreground">
            Move across this area and the glow moves with you. On a touch screen it rests
            at the top.
          </p>
        )}
      </Over>
    ),
    code: (values) => `<section class="relative">
  <Spotlight${attrs(values, spotlightProps)} />
  …
</section>`,
  },

  marquee: {
    imports: ["Marquee"],
    props: marqueeProps,
    demo: (values, size) => (
      <Centered size={size} class="px-0">
        <Marquee
          class={cn("w-full", size === "stage" && "max-w-3xl")}
          gap={size === "tile" ? "2rem" : undefined}
          duration={values().duration as number}
          reverse={values().reverse as boolean}
          pauseOnHover={values().pauseOnHover as boolean}
          repeat={values().repeat as number}
        >
          <For each={PRODUCTS}>
            {(name) => (
              <span
                class={cn(
                  "font-semibold tracking-tight whitespace-nowrap text-muted-foreground",
                  size === "tile" ? "text-sm" : "text-xl",
                )}
              >
                {name}
              </span>
            )}
          </For>
        </Marquee>
      </Centered>
    ),
    code: (values) => `<Marquee${attrs(values, marqueeProps)}>
${PRODUCTS.map((name) => `  <span>${name}</span>`).join("\n")}
</Marquee>`,
  },

  "fluid-gradient": {
    imports: ["FluidGradient"],
    props: fluidProps,
    demo: (values, size) => (
      <>
        <FluidGradient
          colors={FLUID_COLORS}
          blur={size === "tile" ? 36 : (values().blur as number)}
          duration={values().duration as number}
        />
        {size === "stage" && (
          <Over>
            <p class="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Plan the week in one calm view
            </p>
            <p class="max-w-sm text-sm text-pretty text-foreground/70">
              Colour fields drift behind the section, each on its own slow loop.
            </p>
          </Over>
        )}
      </>
    ),
    code: (values) => `<section class="relative overflow-hidden">
  <FluidGradient
    colors={${list(FLUID_COLORS)}}${attrLines(values, fluidProps, "    ")}
  />
  …
</section>`,
  },

  "dither-background": {
    imports: ["DitherBackground"],
    props: ditherProps,
    // The canvas sizes itself to `cell` and decides whether to animate when it
    // mounts, so it is built again when a control changes.
    demo: (values) => (
      <Remount
        key={`${values().field}:${values().cell}:${values().speed}:${values().focus}:${values().sun}`}
      >
        <DitherBackground
          field={values().field as "waves" | "terrain"}
          cell={values().cell as number}
          speed={values().speed as number}
          focus={values().focus as number}
          sun={values().sun as number}
        />
      </Remount>
    ),
    code: (values) => `<section class="relative">
  <DitherBackground${attrs(values, ditherProps)} />
  …
</section>`,
  },

  "window-frame": {
    imports: ["WindowFrame"],
    props: windowProps,
    demo: (_values, size) => (
      <Centered size={size}>
        <WindowFrame
          address="app.example.com/inbox"
          class={cn("w-full", size === "stage" && "max-w-md")}
          contentClass="divide-y divide-border"
        >
          <For each={size === "tile" ? INBOX.slice(0, 2) : INBOX}>
            {(mail) => (
              <div
                class={cn(
                  "flex items-center gap-3",
                  size === "tile" ? "px-3 py-2" : "px-4 py-3",
                )}
              >
                <span
                  class={cn(
                    "grid shrink-0 place-items-center rounded-full bg-muted font-semibold text-muted-foreground",
                    size === "tile" ? "size-6 text-[10px]" : "size-8 text-xs",
                  )}
                  aria-hidden="true"
                >
                  {mail.initials}
                </span>
                <div class="min-w-0 flex-1">
                  <p
                    class={cn(
                      "truncate font-medium text-foreground",
                      size === "tile" ? "text-xs" : "text-sm",
                    )}
                  >
                    {mail.from}
                  </p>
                  {size === "stage" && (
                    <p class="truncate text-xs text-muted-foreground">{mail.subject}</p>
                  )}
                </div>
                <span class="shrink-0 text-xs text-muted-foreground">{mail.at}</span>
              </div>
            )}
          </For>
        </WindowFrame>
      </Centered>
    ),
    code: () => `<WindowFrame address="app.example.com/inbox" contentClass="divide-y divide-border">
${INBOX.map((mail) => `  <div class="px-4 py-3 text-sm">${mail.subject}</div>`).join("\n")}
</WindowFrame>`,
  },

  ruler: {
    imports: ["Ruler"],
    props: rulerProps,
    demo: (values, size) => (
      <>
        <Ruler
          orientation={values().orientation as "horizontal" | "vertical"}
          step={values().step as number}
          major={values().major as number}
          class={rulerEdge(values())}
        />
        <Over>
          <p
            class={cn(
              "rounded-md border border-dashed border-border font-mono text-muted-foreground",
              size === "tile" ? "px-2 py-1 text-[11px]" : "px-3 py-1.5 text-xs",
            )}
          >
            Every {values().step as number} px, tall every{" "}
            {(values().step as number) * (values().major as number)} px
          </p>
        </Over>
      </>
    ),
    code: (values) => `<div class="relative">
  <Ruler${attrs(values, rulerProps)} class="${rulerEdge(values)}" />
  …
</div>`,
  },

  "guide-rails": {
    imports: ["GuideRails"],
    props: railsProps,
    // No side padding: the dividers run the full width of the box, past the rails.
    demo: (values, size) => (
      <Centered size={size} class="px-0">
        <GuideRails
          class="w-full"
          innerClass={RAILS_INNER}
          top={values().top as boolean}
          bottom={values().bottom as boolean}
        >
          <div class={size === "tile" ? "px-4 py-5" : "px-6 py-10"}>
            <p
              class={cn(
                "font-semibold tracking-tight text-foreground",
                size === "tile" ? "text-sm" : "text-xl",
              )}
            >
              Start with the outline
            </p>
            {size === "stage" && (
              <p class="mt-2 text-sm text-pretty text-muted-foreground">
                Rails mark the content edges, and a divider marks where each section
                begins.
              </p>
            )}
          </div>
        </GuideRails>
      </Centered>
    ),
    code: (
      values,
    ) => `<GuideRails${attrs(values, railsProps)} innerClass="${RAILS_INNER}">
  <div class="px-6 py-10">…</div>
</GuideRails>`,
  },

  "text-reveal": {
    imports: ["TextReveal"],
    props: revealProps,
    demo: (values, size) => <TextRevealDemo values={values} size={size} />,
    code: (values) => `<h2>
  <TextReveal text="${REVEAL_TEXT}"${attrs(values, revealProps)} />
</h2>`,
  },

  "terminal-session": {
    imports: ["TerminalSession"],
    props: terminalProps,
    // Built again when a control changes, so the session replays with the new timing.
    demo: (values, size) => (
      <Centered size={size}>
        <div
          class={cn(
            "w-full rounded-xl border border-border bg-muted/40",
            size === "stage" && "max-w-lg",
          )}
        >
          <Remount key={`${values().typeSpeed}:${values().lineDelay}:${values().loop}`}>
            <TerminalSession
              lines={SESSION}
              typeSpeed={values().typeSpeed as number}
              lineDelay={values().lineDelay as number}
              loop={values().loop as boolean}
              class={size === "tile" ? "p-3 text-[10px]" : "p-4"}
            />
          </Remount>
        </div>
      </Centered>
    ),
    code: (values) => `<TerminalSession
  lines={[
${SESSION.map((line) => `    { kind: "${line.kind}", text: "${line.text}" },`).join("\n")}
  ]}${attrLines(values, terminalProps)}
/>`,
  },

  "orbit-diagram": {
    imports: ["OrbitDiagram"],
    props: orbitProps,
    demo: (values, size) => (
      <Centered size={size}>
        <OrbitDiagram
          variant={values().variant as "sequence" | "orbit" | "focus"}
          class={size === "tile" ? "max-w-[200px]" : "max-w-sm"}
        />
      </Centered>
    ),
    code: (values) => `<OrbitDiagram${attrs(values, orbitProps)} class="max-w-sm" />`,
  },

  "gradient-ring": {
    imports: ["GradientRing"],
    props: ringProps,
    demo: (values, size) => (
      <Centered size={size}>
        <GradientRing
          class={size === "tile" ? "w-48" : "w-full max-w-sm"}
          width={values().width as number}
          duration={values().duration as number}
          glow={values().glow as boolean}
        >
          <div class={cn("rounded-2xl bg-background", size === "tile" ? "p-4" : "p-6")}>
            <p class="text-xs text-muted-foreground">Pro plan</p>
            <p
              class={cn(
                "mt-1 font-semibold tracking-tight text-foreground",
                size === "tile" ? "text-sm" : "text-2xl",
              )}
            >
              Everything, unlimited
            </p>
            {size === "stage" && (
              <p class="mt-2 text-sm text-pretty text-muted-foreground">
                Unlimited projects, shared workspaces and priority support.
              </p>
            )}
          </div>
        </GradientRing>
      </Centered>
    ),
    code: (values) => `<GradientRing${attrs(values, ringProps)} class="max-w-sm">
  <div class="rounded-2xl bg-background p-6">…</div>
</GradientRing>`,
  },

  "word-rotator": {
    imports: ["WordRotator"],
    props: rotatorProps,
    // The timer is set once, on mount, so a new interval needs a new rotator.
    demo: (values, size) => (
      <Centered size={size}>
        <p
          class={cn(
            "text-center font-semibold tracking-tight text-foreground",
            size === "tile" ? "text-lg" : "text-2xl sm:text-4xl",
          )}
        >
          Say goodbye to
          <br />
          <Remount key={`interval:${values().interval}`}>
            <WordRotator
              words={ROTATOR_WORDS}
              interval={values().interval as number}
              align={values().align as "start" | "center"}
              class="text-brand"
            />
          </Remount>
        </p>
      </Centered>
    ),
    code: (values) => `<h2 class="text-center">
  Say goodbye to
  <br />
  <WordRotator
    words={${list(ROTATOR_WORDS)}}${attrLines(values, rotatorProps, "    ")}
    class="text-brand"
  />
</h2>`,
  },

  "shimmer-text": {
    imports: ["ShimmerText"],
    props: shimmerProps,
    demo: (values, size) => (
      <Centered size={size}>
        <ShimmerText
          duration={values().duration as number}
          class={cn(
            "font-medium text-muted-foreground",
            size === "tile" ? "text-sm" : "text-xl",
          )}
        >
          Generating your summary…
        </ShimmerText>
      </Centered>
    ),
    code: (values) =>
      `<ShimmerText${attrs(values, shimmerProps)} class="text-muted-foreground">
  Generating your summary…
</ShimmerText>`,
  },

  "grain-gradient": {
    imports: ["GrainGradient"],
    props: grainProps,
    demo: (values, size) => (
      <>
        <GrainGradient
          colors={GRAIN_COLORS}
          base={GRAIN_BASE}
          grain={values().grain as number}
        />
        {size === "stage" && (
          <Over>
            <p class="max-w-md font-serif text-2xl leading-snug text-balance text-white sm:text-3xl">
              “We stopped hunting for stock photos. The page finally feels like ours.”
            </p>
            <p class="mt-2 text-sm text-white/75">Mara Lindqvist, design lead</p>
          </Over>
        )}
      </>
    ),
    code: (values) => `<div class="relative overflow-hidden rounded-3xl">
  <GrainGradient
    colors={${list(GRAIN_COLORS)}}
    base="${GRAIN_BASE}"${attrLines(values, grainProps, "    ")}
  />
  …
</div>`,
  },

  "surface-button": {
    imports: ["surfaceButton", "surfaceButtonOutline"],
    props: [],
    demo: (_values, size) => (
      // The pair wraps when a tile is too narrow for both side by side.
      <Centered size={size} class="flex-wrap content-center gap-3">
        <Button size={size === "tile" ? "sm" : "lg"} class={surfaceButton}>
          Get started
        </Button>
        <Button
          variant="outline"
          size={size === "tile" ? "sm" : "lg"}
          class={surfaceButtonOutline}
        >
          Learn more
        </Button>
      </Centered>
    ),
    code: () => `<Button size="lg" class={surfaceButton}>Get started</Button>
<Button variant="outline" size="lg" class={surfaceButtonOutline}>Learn more</Button>`,
  },
};
