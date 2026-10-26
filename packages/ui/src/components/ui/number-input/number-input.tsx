/**
 * NumberInput — Ark UI's number machine: stepper buttons, keyboard and wheel
 * stepping, min/max clamping, locale formatting and drag-to-scrub.
 *
 * Usage:
 *   <NumberInput defaultValue="5" min={0} max={10}>
 *     <NumberInputLabel>Quantity</NumberInputLabel>
 *     <NumberInputControl />
 *   </NumberInput>
 *
 *   // Compose the control yourself:
 *   <NumberInputControl>
 *     <NumberInputDecrementTrigger />
 *     <NumberInputInput />
 *     <NumberInputIncrementTrigger />
 *   </NumberInputControl>
 *
 *   <NumberInput formatOptions={{ style: "currency", currency: "USD" }} />
 */
import { NumberInput as NumberInputPrimitive } from "@ark-ui/solid/number-input";
import ChevronDownIcon from "lucide-solid/icons/chevron-down";
import ChevronUpIcon from "lucide-solid/icons/chevron-up";
import { type ComponentProps, splitProps } from "solid-js";

import { cn } from "@/lib/utils";

const rootClass = "flex w-full flex-col gap-1.5";

function NumberInput(props: ComponentProps<typeof NumberInputPrimitive.Root>) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <NumberInputPrimitive.Root
      data-slot="number-input"
      class={cn(rootClass, local.class)}
      {...rest}
    />
  );
}

/** Pair with `useNumberInput()` to drive it from outside. */
function NumberInputRootProvider(
  props: ComponentProps<typeof NumberInputPrimitive.RootProvider>,
) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <NumberInputPrimitive.RootProvider
      data-slot="number-input"
      class={cn(rootClass, local.class)}
      {...rest}
    />
  );
}

function NumberInputLabel(props: ComponentProps<typeof NumberInputPrimitive.Label>) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <NumberInputPrimitive.Label
      data-slot="number-input-label"
      class={cn(
        "text-sm leading-none font-medium select-none data-disabled:opacity-50",
        local.class,
      )}
      {...rest}
    />
  );
}

/**
 * The bordered box. With no children it renders input + stacked steppers;
 * pass children to lay the parts out yourself.
 */
function NumberInputControl(props: ComponentProps<typeof NumberInputPrimitive.Control>) {
  const [local, rest] = splitProps(props, ["class", "children"]);
  return (
    <NumberInputPrimitive.Control
      data-slot="number-input-control"
      class={cn(
        "flex h-9 w-full items-stretch overflow-hidden rounded-md border border-border bg-popover",
        "focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/20",
        "data-invalid:border-destructive data-invalid:focus-within:ring-destructive/20",
        "data-disabled:cursor-not-allowed data-disabled:opacity-50",
        local.class,
      )}
      {...rest}
    >
      {local.children ?? (
        <>
          <NumberInputInput />
          <div class="flex flex-col border-l border-border">
            <NumberInputIncrementTrigger class="flex-1" />
            <NumberInputDecrementTrigger class="flex-1 border-t border-border" />
          </div>
        </>
      )}
    </NumberInputPrimitive.Control>
  );
}

function NumberInputInput(props: ComponentProps<typeof NumberInputPrimitive.Input>) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <NumberInputPrimitive.Input
      data-slot="number-input-input"
      class={cn(
        "min-w-0 flex-1 bg-transparent px-3 text-sm text-foreground tabular-nums outline-none",
        "placeholder:text-muted-foreground disabled:cursor-not-allowed",
        local.class,
      )}
      {...rest}
    />
  );
}

const triggerClass = [
  "flex w-8 shrink-0 cursor-pointer items-center justify-center text-muted-foreground transition-colors",
  "hover:bg-muted hover:text-foreground",
  "data-disabled:pointer-events-none data-disabled:opacity-40",
  "[&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-3.5",
];

function NumberInputIncrementTrigger(
  props: ComponentProps<typeof NumberInputPrimitive.IncrementTrigger>,
) {
  const [local, rest] = splitProps(props, ["class", "children"]);
  return (
    <NumberInputPrimitive.IncrementTrigger
      data-slot="number-input-increment"
      class={cn(triggerClass, local.class)}
      {...rest}
    >
      {local.children ?? <ChevronUpIcon />}
    </NumberInputPrimitive.IncrementTrigger>
  );
}

function NumberInputDecrementTrigger(
  props: ComponentProps<typeof NumberInputPrimitive.DecrementTrigger>,
) {
  const [local, rest] = splitProps(props, ["class", "children"]);
  return (
    <NumberInputPrimitive.DecrementTrigger
      data-slot="number-input-decrement"
      class={cn(triggerClass, local.class)}
      {...rest}
    >
      {local.children ?? <ChevronDownIcon />}
    </NumberInputPrimitive.DecrementTrigger>
  );
}

/** Drag horizontally on this element to change the value. */
function NumberInputScrubber(
  props: ComponentProps<typeof NumberInputPrimitive.Scrubber>,
) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <NumberInputPrimitive.Scrubber
      data-slot="number-input-scrubber"
      class={cn("cursor-ew-resize select-none", local.class)}
      {...rest}
    />
  );
}

const NumberInputValueText = NumberInputPrimitive.ValueText;
const NumberInputContext = NumberInputPrimitive.Context;

export {
  NumberInput,
  NumberInputRootProvider,
  NumberInputLabel,
  NumberInputControl,
  NumberInputInput,
  NumberInputIncrementTrigger,
  NumberInputDecrementTrigger,
  NumberInputScrubber,
  NumberInputValueText,
  NumberInputContext,
};
export { useNumberInput, useNumberInputContext } from "@ark-ui/solid/number-input";
