/**
 * Theming, shown rather than described: three choices restyle a real form, and
 * the panel beside it prints the CSS that makes the same change in an app.
 *
 * The choices are applied as custom properties on the wrapper, which is what
 * the printed CSS does at the root: the components read `--brand` and Tailwind's
 * `--radius-*` through `var()`, so nothing in them changes.
 */
import { createSignal, For, type JSX } from "solid-js";

import { PatternBackground } from "@/components/effects/pattern-background";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SegmentGroup, SegmentGroupItem } from "@/components/ui/segment-group";
import { CodeBlock } from "@/docs/code";
import { cn } from "@/lib/utils";

import { MonitorForm } from "./hero";
import { SectionHeading } from "./section";

type Brand = { id: string; label: string; hue: number; light: string; dark: string };

// `light` is the colour on a light surface, `dark` on a dark one, as in the
// token file's two blocks.
const brands: Brand[] = [
  {
    id: "sky",
    label: "Sky",
    hue: 240,
    light: "oklch(0.5 0.134 242.749)",
    dark: "oklch(0.7 0.13 240)",
  },
  {
    id: "emerald",
    label: "Emerald",
    hue: 160,
    light: "oklch(0.5 0.12 160)",
    dark: "oklch(0.72 0.14 160)",
  },
  {
    id: "violet",
    label: "Violet",
    hue: 295,
    light: "oklch(0.5 0.19 295)",
    dark: "oklch(0.72 0.14 295)",
  },
  {
    id: "amber",
    label: "Amber",
    hue: 55,
    light: "oklch(0.56 0.15 55)",
    dark: "oklch(0.77 0.14 65)",
  },
  {
    id: "rose",
    label: "Rose",
    hue: 12,
    light: "oklch(0.55 0.2 12)",
    dark: "oklch(0.72 0.16 12)",
  },
];

const foreground = (brand: Brand) => ({
  light: `oklch(0.98 0.01 ${brand.hue})`,
  dark: `oklch(0.2 0.04 ${brand.hue})`,
});

type Corners = { id: string; label: string; radii?: Record<string, string> };

// Tailwind's own radius scale, which the components use (`rounded-md` for
// controls, `rounded-xl` for cards). "Soft" is the default and overrides nothing.
const corners: Corners[] = [
  {
    id: "square",
    label: "Square",
    radii: { sm: "0", md: "0", lg: "0", xl: "0" },
  },
  { id: "soft", label: "Soft" },
  {
    id: "round",
    label: "Round",
    radii: { sm: "0.5rem", md: "0.75rem", lg: "1rem", xl: "1.25rem" },
  },
];

type Font = { id: string; label: string; family?: string };

const fonts: Font[] = [
  { id: "plex", label: "Plex Sans" },
  { id: "system", label: "System", family: "system-ui, sans-serif" },
  { id: "mono", label: "Mono", family: '"JetBrains Mono", ui-monospace, monospace' },
];

export function Theming() {
  const [brandId, setBrandId] = createSignal("violet");
  const [cornersId, setCornersId] = createSignal("round");
  const [fontId, setFontId] = createSignal("plex");

  const brand = () => brands.find((b) => b.id === brandId())!;
  const corner = () => corners.find((c) => c.id === cornersId())!;
  const font = () => fonts.find((f) => f.id === fontId())!;

  const style = (): JSX.CSSProperties => {
    const fg = foreground(brand());
    const vars: Record<string, string> = {
      "--brand": `light-dark(${brand().light}, ${brand().dark})`,
      "--brand-foreground": `light-dark(${fg.light}, ${fg.dark})`,
    };
    for (const [size, value] of Object.entries(corner().radii ?? {})) {
      vars[`--radius-${size}`] = value;
    }
    const family = font().family;
    if (family) vars["font-family"] = family;
    return vars as JSX.CSSProperties;
  };

  const css = () => {
    const fg = foreground(brand());
    const theme = [
      ...(font().family ? [`  --font-sans: ${font().family};`] : []),
      ...Object.entries(corner().radii ?? {}).map(
        ([size, value]) => `  --radius-${size}: ${value};`,
      ),
    ];
    return [
      "/* src/index.css, after the Tailwind import */",
      ":root {",
      `  --brand: ${brand().light};`,
      `  --brand-foreground: ${fg.light};`,
      "}",
      ".dark {",
      `  --brand: ${brand().dark};`,
      `  --brand-foreground: ${fg.dark};`,
      "}",
      ...(theme.length > 0 ? ["@theme {", ...theme, "}"] : []),
    ].join("\n");
  };

  return (
    <>
      <SectionHeading
        title="Restyle it from one stylesheet"
        lede="Every component reads the same few tokens. Change the brand colour, the corners or the typeface and the whole set follows, in light and dark."
      />

      <div class="grid border-t border-dashed border-border *:min-w-0 lg:grid-cols-[17rem_1fr_1.15fr]">
        <div class="flex flex-col gap-6 p-4 sm:p-6">
          <Control label="Brand" value={brand().label}>
            <div class="flex gap-2" role="group" aria-label="Brand colour">
              <For each={brands}>
                {(b) => (
                  <button
                    type="button"
                    aria-label={b.label}
                    aria-pressed={b.id === brandId()}
                    onClick={() => setBrandId(b.id)}
                    class={cn(
                      "size-7 rounded-full outline-offset-2 outline-foreground transition-transform",
                      "hover:scale-110 focus-visible:outline-2 aria-pressed:outline-2",
                    )}
                    style={{ background: `light-dark(${b.light}, ${b.dark})` }}
                  />
                )}
              </For>
            </div>
          </Control>
          <Control label="Corners" value={corner().label}>
            <SegmentGroup
              value={cornersId()}
              onValueChange={(e) => e.value && setCornersId(e.value)}
              aria-label="Corners"
              class="w-full *:data-[slot=segment-group-item]:flex-1"
            >
              <For each={corners}>
                {(c) => <SegmentGroupItem value={c.id}>{c.label}</SegmentGroupItem>}
              </For>
            </SegmentGroup>
          </Control>
          <Control label="Typeface" value={font().label}>
            <SegmentGroup
              value={fontId()}
              onValueChange={(e) => e.value && setFontId(e.value)}
              aria-label="Typeface"
              class="w-full *:data-[slot=segment-group-item]:flex-1"
            >
              <For each={fonts}>
                {(f) => <SegmentGroupItem value={f.id}>{f.label}</SegmentGroupItem>}
              </For>
            </SegmentGroup>
          </Control>
        </div>

        <div class="relative border-t border-dashed border-border lg:border-t-0 lg:border-l">
          <PatternBackground size={14} fade="none" class="text-foreground/10" />
          <div
            class="relative flex flex-col items-center gap-4 px-4 py-10 sm:px-6"
            style={style()}
          >
            <MonitorForm />
            <div class="flex flex-wrap items-center justify-center gap-2">
              <Button variant="brand">Brand</Button>
              <Button>Default</Button>
              <Button variant="outline">Outline</Button>
              <Badge variant="brand">New</Badge>
            </div>
          </div>
        </div>

        {/* The CSS follows the controls, so it is highlighted in the browser. */}
        <CodeBlock
          flush
          live
          lang="css"
          code={css()}
          class="border-t border-dashed border-border lg:border-t-0 lg:border-l"
        />
      </div>
    </>
  );
}

function Control(props: { label: string; value: string; children: JSX.Element }) {
  return (
    <div class="flex flex-col gap-2.5">
      <p class="flex items-baseline justify-between text-sm">
        <span class="font-medium">{props.label}</span>
        <span class="text-muted-foreground">{props.value}</span>
      </p>
      {props.children}
    </div>
  );
}
