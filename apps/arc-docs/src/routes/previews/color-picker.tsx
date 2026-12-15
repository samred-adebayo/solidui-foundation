import { createFileRoute } from "@tanstack/solid-router";
import CheckIcon from "lucide-solid/icons/check";
import { createSignal, For } from "solid-js";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  ColorPicker,
  ColorPickerArea,
  ColorPickerAreaBackground,
  ColorPickerAreaThumb,
  ColorPickerChannelInput,
  ColorPickerControl,
  ColorPickerHiddenInput,
  ColorPickerLabel,
  ColorPickerContent,
  ColorPickerRoot,
  ColorPickerSliders,
  ColorPickerSwatch,
  ColorPickerSwatchGroup,
  ColorPickerSwatchIndicator,
  ColorPickerSwatchTrigger,
  ColorPickerTrigger,
  ColorPickerValuePreview,
  ColorPickerValueText,
  ColorPickerView,
  parseColor,
} from "@/components/ui/color-picker";
import { Field, FieldDescription, FieldError } from "@/components/ui/field";
import { PreviewPage } from "@/docs/preview";

export const Route = createFileRoute("/previews/color-picker")({
  component: RouteComponent,
});

function Section(props: { title: string; description?: string; children: any }) {
  return (
    <section class="flex flex-col gap-3">
      <div class="flex flex-col gap-1">
        <h2 class="text-sm font-medium text-foreground">{props.title}</h2>
        {props.description && (
          <p class="text-xs text-muted-foreground">{props.description}</p>
        )}
      </div>
      <div class="flex flex-wrap items-start gap-4">{props.children}</div>
    </section>
  );
}

const brandSwatches = ["#0ea5e9", "#8b5cf6", "#ec4899", "#f97316", "#22c55e", "#64748b"];

function RouteComponent() {
  const [color, setColor] = createSignal(parseColor("hsl(20, 100%, 50%)"));
  const [submitted, setSubmitted] = createSignal<string | null>(null);

  return (
    <PreviewPage name="color-picker">
      {/* ─── Basic ────────────────────────────────────────────────────── */}
      <Section
        title="Basic"
        description="One-liner. Control, saturation area, hue / alpha sliders, and hex / alpha inputs."
      >
        <ColorPicker
          label="Color Picker"
          defaultValue={parseColor("#eb5e41")}
          swatches={[]}
        />
      </Section>

      {/* ─── Controlled ─────────────────────────────────────────────── */}
      <Section
        title="Controlled"
        description="Drive the value from a signal — the same pattern you'd use with TanStack Form."
      >
        <div class="flex flex-col gap-3">
          <ColorPicker
            label="Brand color"
            value={color()}
            onValueChange={(e) => setColor(e.value)}
          />
          <div class="flex gap-2">
            <Button
              size="sm"
              variant="outline"
              onClick={() => setColor(parseColor("#22c55e"))}
            >
              Set green
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => setColor(parseColor("#0ea5e9"))}
            >
              Set blue
            </Button>
          </div>
          <p class="text-xs text-muted-foreground">
            Current value:{" "}
            <code class="rounded bg-muted px-1.5 py-0.5">{color().toString("hex")}</code>
          </p>
        </div>
      </Section>

      {/* ─── Custom swatches ────────────────────────────────────────── */}
      <Section
        title="Custom swatches"
        description="Pass swatches={[...]} for your own presets, or swatches={[]} to hide the group."
      >
        <ColorPicker
          label="With brand presets"
          defaultValue={parseColor("#8b5cf6")}
          swatches={brandSwatches}
        />
        <ColorPicker
          label="No presets"
          defaultValue={parseColor("#8b5cf6")}
          swatches={[]}
        />
      </Section>

      {/* ─── Swatch only ────────────────────────────────────────────── */}
      <Section
        title="Swatch only"
        description="Compound parts: an inline picker with just the preset grid. Good for a compact palette."
      >
        <ColorPickerRoot inline defaultValue={parseColor("#0ea5e9")}>
          <output class="text-sm text-muted-foreground">
            Selected: <ColorPickerValueText />
          </output>
          <ColorPickerSwatchGroup class="mt-2">
            <For each={brandSwatches}>
              {(c) => (
                <ColorPickerSwatchTrigger value={c}>
                  <ColorPickerSwatch value={c}>
                    <ColorPickerSwatchIndicator>
                      <CheckIcon />
                    </ColorPickerSwatchIndicator>
                  </ColorPickerSwatch>
                </ColorPickerSwatchTrigger>
              )}
            </For>
          </ColorPickerSwatchGroup>
        </ColorPickerRoot>
      </Section>

      {/* ─── Inline ─────────────────────────────────────────────────── */}
      <Section
        title="Inline"
        description="Skip the popover — render the picker directly. Good for dashboards / filter panels."
      >
        <ColorPicker inline defaultValue={parseColor("#eb5e41")} />
      </Section>

      {/* ─── Format views (compound) ────────────────────────────────── */}
      <Section
        title="Format views"
        description="ColorPicker.View swaps channel inputs by format. Edit rgba hex/alpha or hsla numerically."
      >
        <ColorPickerRoot class="w-64" defaultValue={parseColor("#eb5e41")}>
          <ColorPickerControl>
            <ColorPickerChannelInput channel="hex" class="flex-1" />
            <ColorPickerTrigger>
              <ColorPickerValuePreview />
            </ColorPickerTrigger>
          </ColorPickerControl>
          <ColorPickerContent>
            <ColorPickerArea>
              <ColorPickerAreaBackground />
              <ColorPickerAreaThumb />
            </ColorPickerArea>
            <ColorPickerSliders />
            <ColorPickerView format="rgba">
              <div class="flex items-center gap-2">
                <ColorPickerChannelInput channel="hex" class="flex-1" />
                <ColorPickerChannelInput channel="alpha" class="w-16" />
              </div>
            </ColorPickerView>
            <ColorPickerView format="hsla">
              <div class="flex items-center gap-2">
                <ColorPickerChannelInput channel="hue" />
                <ColorPickerChannelInput channel="saturation" />
                <ColorPickerChannelInput channel="lightness" />
              </div>
            </ColorPickerView>
          </ColorPickerContent>
          <ColorPickerHiddenInput />
        </ColorPickerRoot>
      </Section>

      {/* ─── With Field ─────────────────────────────────────────────── */}
      <Section
        title="With Field"
        description="Wrap in Field for label association, helper text, and error text."
      >
        <Field class="w-64" invalid>
          <ColorPickerRoot defaultValue={parseColor("#eb5e41")}>
            <ColorPickerLabel>Label</ColorPickerLabel>
            <ColorPickerControl>
              <ColorPickerChannelInput channel="hex" class="flex-1" />
              <ColorPickerTrigger>
                <ColorPickerValuePreview />
              </ColorPickerTrigger>
            </ColorPickerControl>
            <ColorPickerHiddenInput />
          </ColorPickerRoot>
          <FieldDescription>Pick your accent color.</FieldDescription>
          <FieldError>This color is required.</FieldError>
        </Field>
      </Section>

      {/* ─── Native form ────────────────────────────────────────────── */}
      <Section
        title="Native form"
        description="Pass name= and Ark submits the value as a form field. No glue code."
      >
        <form
          class="flex flex-col gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            const accent = new FormData(e.currentTarget).get("accent");
            setSubmitted(typeof accent === "string" ? accent : "(none)");
          }}
        >
          <ColorPicker
            label="Accent color"
            name="accent"
            defaultValue={parseColor("#eb5e41")}
          />
          <Button type="submit" size="sm" class="self-start">
            Submit
          </Button>
          {submitted() !== null && (
            <p class="text-xs text-muted-foreground">
              Submitted: <code class="rounded bg-muted px-1.5 py-0.5">{submitted()}</code>
            </p>
          )}
        </form>
      </Section>

      {/* ─── In a card ──────────────────────────────────────────────── */}
      <Section
        title="In a card"
        description="A 'theme settings' panel using the inline picker."
      >
        <Card class="w-80 gap-4 p-4">
          <div class="flex flex-col gap-1">
            <p class="text-sm font-medium">Theme accent</p>
            <p class="text-xs text-muted-foreground">
              Choose the accent color for your workspace.
            </p>
          </div>
          <ColorPicker inline defaultValue={parseColor("#8b5cf6")} />
          <Button size="sm" class="self-start">
            Save
          </Button>
        </Card>
      </Section>
    </PreviewPage>
  );
}
