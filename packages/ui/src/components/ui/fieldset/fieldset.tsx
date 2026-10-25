/**
 * Fieldset — groups related fields under a legend, propagating
 * disabled/invalid to everything inside (Ark UI fieldset).
 *
 * Usage:
 *   <Fieldset invalid={hasErrors()}>
 *     <FieldsetLegend>Shipping address</FieldsetLegend>
 *     <FieldsetHelperText>Where should we send it?</FieldsetHelperText>
 *     <Field>…</Field>
 *     <Field>…</Field>
 *     <FieldsetErrorText>Fix the highlighted fields.</FieldsetErrorText>
 *   </Fieldset>
 */
import { Fieldset as FieldsetPrimitive } from "@ark-ui/solid/fieldset";
import { type ComponentProps, splitProps } from "solid-js";

import { cn } from "@/lib/utils";

const rootClass =
  "flex w-full min-w-0 flex-col gap-4 border-0 p-0 data-disabled:opacity-50";

function Fieldset(props: ComponentProps<typeof FieldsetPrimitive.Root>) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <FieldsetPrimitive.Root
      data-slot="fieldset"
      class={cn(rootClass, local.class)}
      {...rest}
    />
  );
}

/** Pair with `useFieldset()` to drive it from outside. */
function FieldsetRootProvider(
  props: ComponentProps<typeof FieldsetPrimitive.RootProvider>,
) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <FieldsetPrimitive.RootProvider
      data-slot="fieldset"
      class={cn(rootClass, local.class)}
      {...rest}
    />
  );
}

function FieldsetLegend(props: ComponentProps<typeof FieldsetPrimitive.Legend>) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <FieldsetPrimitive.Legend
      data-slot="fieldset-legend"
      class={cn("mb-1.5 p-0 text-base font-medium", local.class)}
      {...rest}
    />
  );
}

function FieldsetHelperText(props: ComponentProps<typeof FieldsetPrimitive.HelperText>) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <FieldsetPrimitive.HelperText
      data-slot="fieldset-helper-text"
      class={cn("text-sm text-muted-foreground", local.class)}
      {...rest}
    />
  );
}

function FieldsetErrorText(props: ComponentProps<typeof FieldsetPrimitive.ErrorText>) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <FieldsetPrimitive.ErrorText
      data-slot="fieldset-error-text"
      class={cn("text-sm text-destructive", local.class)}
      {...rest}
    />
  );
}

const FieldsetContext = FieldsetPrimitive.Context;

export {
  Fieldset,
  FieldsetRootProvider,
  FieldsetLegend,
  FieldsetHelperText,
  FieldsetErrorText,
  FieldsetContext,
};
export { useFieldset, useFieldsetContext } from "@ark-ui/solid/fieldset";
