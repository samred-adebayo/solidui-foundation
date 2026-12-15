/**
 * ColorPicker — Ark UI's color machine + our dashboard styling.
 *
 * Two API shapes (same pattern as DatePicker):
 *
 *   1) Convenience one-liner — most usages will be this. Reproduces the
 *      Park UI reference layout: hex input + trigger swatch, saturation area,
 *      eye-dropper + hue/alpha sliders, hex/alpha inputs, and a "Saved Colors"
 *      preset group:
 *
 *      <ColorPicker
 *        label="Color Picker"
 *        defaultValue={parseColor("#eb5e41")}
 *      />
 *
 *      Pass `swatches={[...]}` for custom presets, `swatches={[]}` to hide the
 *      group, or `inline` to skip the popover.
 *
 *   2) Compound parts — for format views, custom controls, swatch-only pickers:
 *
 *      <ColorPickerRoot>
 *        <ColorPickerControl>
 *          <ColorPickerChannelInput channel="hex" />
 *          <ColorPickerTrigger>
 *            <ColorPickerValueSwatch />
 *          </ColorPickerTrigger>
 *        </ColorPickerControl>
 *        <ColorPickerContent>
 *          <ColorPickerArea>
 *            <ColorPickerAreaBackground />
 *            <ColorPickerAreaThumb />
 *          </ColorPickerArea>
 *          <ColorPickerSliders />
 *        </ColorPickerContent>
 *      </ColorPickerRoot>
 *
 * `parseColor` is re-exported for setting `defaultValue` / `value`:
 *
 *      <ColorPicker defaultValue={parseColor("hsl(20, 100%, 50%)")} />
 *
 * Built on @ark-ui/solid/color-picker — value type is Ark's `Color` object;
 * use `color.toString("hex")` etc. to read it, or the HiddenInput for forms.
 */
import { ColorPicker as ColorPickerPrimitive } from "@ark-ui/solid/color-picker";
import CheckIcon from "lucide-solid/icons/check";
import PipetteIcon from "lucide-solid/icons/pipette";
import { type ComponentProps, type JSX, For, Show, children, splitProps } from "solid-js";
import { Portal } from "solid-js/web";

import { cn } from "@/lib/utils";

// Re-export the Color helper so consumers don't depend on @zag-js directly.
export { parseColor } from "@ark-ui/solid/color-picker";

/** Ten evenly-spaced HSL hues — the default "Saved Colors" presets. */
const colorPickerPresets = [
  "hsl(10, 81%, 59%)",
  "hsl(60, 81%, 59%)",
  "hsl(100, 81%, 59%)",
  "hsl(175, 81%, 59%)",
  "hsl(190, 81%, 59%)",
  "hsl(205, 81%, 59%)",
  "hsl(220, 81%, 59%)",
  "hsl(250, 81%, 59%)",
  "hsl(280, 81%, 59%)",
  "hsl(350, 81%, 59%)",
];

// ─── Root ─────────────────────────────────────────────────────────────────────

function ColorPickerRoot(props: ComponentProps<typeof ColorPickerPrimitive.Root>) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <ColorPickerPrimitive.Root
      data-slot="color-picker"
      class={cn("flex flex-col gap-1.5", local.class)}
      {...rest}
    />
  );
}

function ColorPickerRootProvider(
  props: ComponentProps<typeof ColorPickerPrimitive.RootProvider>,
) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <ColorPickerPrimitive.RootProvider
      data-slot="color-picker"
      class={cn("flex flex-col gap-1.5", local.class)}
      {...rest}
    />
  );
}

// ─── Label ────────────────────────────────────────────────────────────────────

function ColorPickerLabel(props: ComponentProps<typeof ColorPickerPrimitive.Label>) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <ColorPickerPrimitive.Label
      data-slot="color-picker-label"
      class={cn(
        "text-sm font-medium text-foreground",
        "data-disabled:opacity-50",
        local.class,
      )}
      {...rest}
    />
  );
}

// ─── Control (input + trigger row) ────────────────────────────────────────────

function ColorPickerControl(props: ComponentProps<typeof ColorPickerPrimitive.Control>) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <ColorPickerPrimitive.Control
      data-slot="color-picker-control"
      class={cn("flex items-center gap-2", local.class)}
      {...rest}
    />
  );
}

// ─── ChannelInput (hex / alpha / rgb / hsl numeric inputs) ────────────────────

function ColorPickerChannelInput(
  props: ComponentProps<typeof ColorPickerPrimitive.ChannelInput>,
) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <ColorPickerPrimitive.ChannelInput
      data-slot="color-picker-channel-input"
      class={cn(
        "flex h-9 w-full min-w-0 rounded-md border border-border bg-popover px-3 py-1 text-sm text-foreground uppercase tabular-nums outline-none",
        "placeholder:text-muted-foreground",
        "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/20",
        "data-invalid:border-destructive data-invalid:ring-3 data-invalid:ring-destructive/20",
        "disabled:pointer-events-none disabled:opacity-50",
        local.class,
      )}
      {...rest}
    />
  );
}

// ─── Trigger (bordered button showing the current value swatch) ───────────────

function ColorPickerTrigger(props: ComponentProps<typeof ColorPickerPrimitive.Trigger>) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <ColorPickerPrimitive.Trigger
      data-slot="color-picker-trigger"
      aria-label="Open color picker"
      class={cn(
        "relative inline-flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-md border border-border bg-popover",
        "transition-colors hover:bg-muted",
        "focus-visible:ring-3 focus-visible:ring-ring/30 focus-visible:outline-none",
        "disabled:pointer-events-none disabled:opacity-50",
        local.class,
      )}
      {...rest}
    />
  );
}

// ─── TransparencyGrid (checkerboard behind translucent colors) ────────────────
// Fills its (relative) parent — used behind value swatches and the alpha slider.

function ColorPickerTransparencyGrid(
  props: ComponentProps<typeof ColorPickerPrimitive.TransparencyGrid>,
) {
  const [local, rest] = splitProps(props, ["class", "size"]);
  return (
    <ColorPickerPrimitive.TransparencyGrid
      data-slot="color-picker-transparency-grid"
      size={local.size ?? "8px"}
      class={cn("absolute inset-0 rounded-[inherit]", local.class)}
      {...rest}
    />
  );
}

// ─── ValueSwatch / Swatch (color fill) ────────────────────────────────────────

function ColorPickerValueSwatch(
  props: ComponentProps<typeof ColorPickerPrimitive.ValueSwatch>,
) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <ColorPickerPrimitive.ValueSwatch
      data-slot="color-picker-value-swatch"
      class={cn("relative size-full rounded-[inherit]", local.class)}
      {...rest}
    />
  );
}

function ColorPickerSwatch(props: ComponentProps<typeof ColorPickerPrimitive.Swatch>) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <ColorPickerPrimitive.Swatch
      data-slot="color-picker-swatch"
      class={cn("relative size-full rounded-[inherit]", local.class)}
      {...rest}
    />
  );
}

/**
 * A value-preview square: transparency grid + current color, in a rounded,
 * bordered box. Drop it inside a <ColorPickerTrigger> or use standalone.
 */
function ColorPickerValuePreview(props: { class?: string }) {
  return (
    <div class={cn("relative size-full rounded-[inherit]", props.class)}>
      <ColorPickerTransparencyGrid />
      <ColorPickerValueSwatch />
    </div>
  );
}

// ─── Popover (Portal + Positioner + Content) ──────────────────────────────────

function ColorPickerContent(props: ComponentProps<typeof ColorPickerPrimitive.Content>) {
  const [local, rest] = splitProps(props, ["class", "children"]);
  return (
    <Portal>
      <ColorPickerPrimitive.Positioner>
        <ColorPickerPrimitive.Content
          data-slot="color-picker-content"
          class={cn(
            "z-50 flex w-64 flex-col gap-3 rounded-lg border border-border bg-popover p-3 text-popover-foreground shadow-md outline-none",
            "data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",
            "data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95",
            local.class,
          )}
          {...rest}
        >
          {local.children}
        </ColorPickerPrimitive.Content>
      </ColorPickerPrimitive.Positioner>
    </Portal>
  );
}

// ─── Inline wrapper (for `inline` mode — no Portal) ───────────────────────────

function ColorPickerInline(props: ComponentProps<"div">) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <div
      data-slot="color-picker-inline"
      class={cn(
        "flex w-64 flex-col gap-3 rounded-lg border border-border bg-popover p-3 text-popover-foreground shadow-sm",
        local.class,
      )}
      {...rest}
    />
  );
}

// ─── Area (2D saturation / brightness field) ──────────────────────────────────

function ColorPickerArea(props: ComponentProps<typeof ColorPickerPrimitive.Area>) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <ColorPickerPrimitive.Area
      data-slot="color-picker-area"
      class={cn("relative h-40 w-full rounded-md", local.class)}
      {...rest}
    />
  );
}

function ColorPickerAreaBackground(
  props: ComponentProps<typeof ColorPickerPrimitive.AreaBackground>,
) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <ColorPickerPrimitive.AreaBackground
      data-slot="color-picker-area-background"
      class={cn("size-full rounded-[inherit]", local.class)}
      {...rest}
    />
  );
}

function ColorPickerAreaThumb(
  props: ComponentProps<typeof ColorPickerPrimitive.AreaThumb>,
) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <ColorPickerPrimitive.AreaThumb
      data-slot="color-picker-area-thumb"
      class={cn(
        "size-4 rounded-full border-2 border-white shadow-sm outline-none",
        "focus-visible:ring-3 focus-visible:ring-ring/40",
        local.class,
      )}
      {...rest}
    />
  );
}

// ─── ChannelSlider (hue / alpha / rgb linear sliders) ─────────────────────────

function ColorPickerChannelSlider(
  props: ComponentProps<typeof ColorPickerPrimitive.ChannelSlider>,
) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <ColorPickerPrimitive.ChannelSlider
      data-slot="color-picker-channel-slider"
      class={cn("relative h-3 w-full rounded-full", local.class)}
      {...rest}
    />
  );
}

function ColorPickerChannelSliderTrack(
  props: ComponentProps<typeof ColorPickerPrimitive.ChannelSliderTrack>,
) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <ColorPickerPrimitive.ChannelSliderTrack
      data-slot="color-picker-channel-slider-track"
      class={cn("size-full rounded-[inherit]", local.class)}
      {...rest}
    />
  );
}

function ColorPickerChannelSliderThumb(
  props: ComponentProps<typeof ColorPickerPrimitive.ChannelSliderThumb>,
) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <ColorPickerPrimitive.ChannelSliderThumb
      data-slot="color-picker-channel-slider-thumb"
      class={cn(
        "size-4 -translate-y-1/2 rounded-full border-2 border-white shadow-sm outline-none",
        "focus-visible:ring-3 focus-visible:ring-ring/40",
        local.class,
      )}
      {...rest}
    />
  );
}

function ColorPickerChannelSliderLabel(
  props: ComponentProps<typeof ColorPickerPrimitive.ChannelSliderLabel>,
) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <ColorPickerPrimitive.ChannelSliderLabel
      data-slot="color-picker-channel-slider-label"
      class={cn("text-xs font-medium text-muted-foreground", local.class)}
      {...rest}
    />
  );
}

// ─── EyeDropper ───────────────────────────────────────────────────────────────

function ColorPickerEyeDropperTrigger(
  props: ComponentProps<typeof ColorPickerPrimitive.EyeDropperTrigger>,
) {
  const [local, rest] = splitProps(props, ["class", "children"]);
  return (
    <ColorPickerPrimitive.EyeDropperTrigger
      data-slot="color-picker-eye-dropper"
      aria-label="Pick a color from the screen"
      class={cn(
        "inline-flex size-9 shrink-0 items-center justify-center rounded-md border border-border bg-popover text-muted-foreground",
        "transition-colors hover:bg-muted hover:text-foreground",
        "focus-visible:ring-3 focus-visible:ring-ring/30 focus-visible:outline-none",
        "disabled:pointer-events-none disabled:opacity-50",
        "[&_svg]:size-4",
        local.class,
      )}
      {...rest}
    >
      {local.children ?? <PipetteIcon />}
    </ColorPickerPrimitive.EyeDropperTrigger>
  );
}

// ─── Swatches (preset color grid) ─────────────────────────────────────────────

function ColorPickerSwatchGroup(
  props: ComponentProps<typeof ColorPickerPrimitive.SwatchGroup>,
) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <ColorPickerPrimitive.SwatchGroup
      data-slot="color-picker-swatch-group"
      class={cn("flex flex-wrap gap-1.5", local.class)}
      {...rest}
    />
  );
}

function ColorPickerSwatchTrigger(
  props: ComponentProps<typeof ColorPickerPrimitive.SwatchTrigger>,
) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <ColorPickerPrimitive.SwatchTrigger
      data-slot="color-picker-swatch-trigger"
      class={cn(
        "relative size-6 shrink-0 overflow-hidden rounded-md border border-border/60",
        "transition-transform hover:scale-105",
        "focus-visible:ring-3 focus-visible:ring-ring/30 focus-visible:outline-none",
        "data-[state=checked]:ring-2 data-[state=checked]:ring-ring data-[state=checked]:ring-offset-1 data-[state=checked]:ring-offset-popover",
        "data-disabled:pointer-events-none data-disabled:opacity-50",
        local.class,
      )}
      {...rest}
    />
  );
}

function ColorPickerSwatchIndicator(
  props: ComponentProps<typeof ColorPickerPrimitive.SwatchIndicator>,
) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <ColorPickerPrimitive.SwatchIndicator
      data-slot="color-picker-swatch-indicator"
      class={cn(
        "absolute inset-0 flex items-center justify-center text-white",
        "[&_svg]:size-3.5 [&_svg]:drop-shadow-[0_1px_1px_rgba(0,0,0,0.5)]",
        local.class,
      )}
      {...rest}
    />
  );
}

// ─── View / ValueText (format-specific containers) ────────────────────────────

function ColorPickerView(props: ComponentProps<typeof ColorPickerPrimitive.View>) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <ColorPickerPrimitive.View
      data-slot="color-picker-view"
      class={cn("flex flex-col gap-2", local.class)}
      {...rest}
    />
  );
}

function ColorPickerValueText(
  props: ComponentProps<typeof ColorPickerPrimitive.ValueText>,
) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <ColorPickerPrimitive.ValueText
      data-slot="color-picker-value-text"
      class={cn("text-sm text-foreground tabular-nums", local.class)}
      {...rest}
    />
  );
}

// ─── HiddenInput (form submission) ────────────────────────────────────────────

function ColorPickerHiddenInput(
  props: ComponentProps<typeof ColorPickerPrimitive.HiddenInput>,
) {
  return <ColorPickerPrimitive.HiddenInput {...props} />;
}

// ─── Context passthrough ──────────────────────────────────────────────────────

const ColorPickerContext = ColorPickerPrimitive.Context;

// ─── Pre-built slider block (eye-dropper + hue + alpha) ───────────────────────
// The verbose part spelled out once; reused by the convenience wrapper.

function ColorPickerSliders() {
  return (
    <div class="flex items-center gap-3">
      <ColorPickerEyeDropperTrigger />
      <div class="flex flex-1 flex-col gap-2">
        <ColorPickerChannelSlider channel="hue">
          <ColorPickerChannelSliderTrack />
          <ColorPickerChannelSliderThumb />
        </ColorPickerChannelSlider>
        <ColorPickerChannelSlider channel="alpha">
          <ColorPickerTransparencyGrid />
          <ColorPickerChannelSliderTrack />
          <ColorPickerChannelSliderThumb />
        </ColorPickerChannelSlider>
      </div>
    </div>
  );
}

// ─── Convenience all-in-one ───────────────────────────────────────────────────

interface ColorPickerProps extends ComponentProps<typeof ColorPickerPrimitive.Root> {
  /** Label rendered above the control. */
  label?: JSX.Element;
  /**
   * Render a static inline picker with no trigger/popover.
   * @default false
   */
  inline?: boolean;
  /**
   * Preset "Saved Colors" swatches shown in the picker body.
   * Pass `[]` to hide the group.
   * @default colorPickerPresets
   */
  swatches?: string[];
}

function ColorPicker(props: ColorPickerProps) {
  const [local, rest] = splitProps(props, ["label", "inline", "swatches"]);
  const swatches = () => local.swatches ?? colorPickerPresets;

  // Inner component so the context-consuming Ark parts are only instantiated
  // once mounted inside <ColorPickerRoot> — not eagerly when ColorPicker runs.
  const Body = () => (
    <>
      <ColorPickerArea>
        <ColorPickerAreaBackground />
        <ColorPickerAreaThumb />
      </ColorPickerArea>

      <ColorPickerSliders />

      <div class="flex items-center gap-2">
        <ColorPickerChannelInput channel="hex" class="flex-1" />
        <ColorPickerChannelInput channel="alpha" class="w-16" />
      </div>

      <Show when={swatches().length > 0}>
        <div class="flex flex-col gap-1.5">
          <span class="text-xs font-medium text-foreground">Saved Colors</span>
          <ColorPickerSwatchGroup>
            <For each={swatches()}>
              {(color) => (
                <ColorPickerSwatchTrigger value={color}>
                  <ColorPickerSwatch value={color}>
                    <ColorPickerSwatchIndicator>
                      <CheckIcon />
                    </ColorPickerSwatchIndicator>
                  </ColorPickerSwatch>
                </ColorPickerSwatchTrigger>
              )}
            </For>
          </ColorPickerSwatchGroup>
        </div>
      </Show>
    </>
  );

  // Resolve `label` once, inside the root. Reading a JSX prop builds its
  // elements again each time, and the extra copy breaks hydration when an
  // element is passed as the label on a server-rendered page.
  const Label = () => {
    const label = children(() => local.label);
    return (
      <Show when={label()}>
        <ColorPickerLabel>{label()}</ColorPickerLabel>
      </Show>
    );
  };

  return (
    <ColorPickerRoot inline={local.inline} {...rest}>
      <Label />

      <Show when={!local.inline}>
        <ColorPickerControl>
          <ColorPickerChannelInput channel="hex" class="flex-1" />
          <ColorPickerTrigger>
            <ColorPickerValuePreview />
          </ColorPickerTrigger>
        </ColorPickerControl>
      </Show>

      <Show
        when={local.inline}
        fallback={
          <ColorPickerContent>
            <Body />
          </ColorPickerContent>
        }
      >
        <ColorPickerInline>
          <Body />
        </ColorPickerInline>
      </Show>

      <ColorPickerHiddenInput />
    </ColorPickerRoot>
  );
}

export {
  ColorPicker,
  ColorPickerRootProvider,
  ColorPickerRoot,
  ColorPickerLabel,
  ColorPickerControl,
  ColorPickerChannelInput,
  ColorPickerTrigger,
  ColorPickerTransparencyGrid,
  ColorPickerValueSwatch,
  ColorPickerValuePreview,
  ColorPickerSwatch,
  ColorPickerContent,
  ColorPickerInline,
  ColorPickerArea,
  ColorPickerAreaBackground,
  ColorPickerAreaThumb,
  ColorPickerChannelSlider,
  ColorPickerChannelSliderTrack,
  ColorPickerChannelSliderThumb,
  ColorPickerChannelSliderLabel,
  ColorPickerEyeDropperTrigger,
  ColorPickerSwatchGroup,
  ColorPickerSwatchTrigger,
  ColorPickerSwatchIndicator,
  ColorPickerView,
  ColorPickerValueText,
  ColorPickerHiddenInput,
  ColorPickerContext,
  ColorPickerSliders,
  colorPickerPresets,
};
export { useColorPicker, useColorPickerContext } from "@ark-ui/solid/color-picker";
