/**
 * Toggle — a two-state button (Ark UI toggle). `data-state="on" | "off"`.
 *
 * Usage:
 *   <Toggle aria-label="Bold"><BoldIcon /></Toggle>
 *   <Toggle variant="outline" pressed={bold()} onPressedChange={setBold}>
 *     <BoldIcon /> Bold
 *   </Toggle>
 */
import { Toggle as TogglePrimitive } from "@ark-ui/solid/toggle";
import { cva, type VariantProps } from "class-variance-authority";
import { type ComponentProps, splitProps } from "solid-js";

import { cn } from "@/lib/utils";

const toggleVariants = cva(
  [
    "inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-md text-sm font-medium whitespace-nowrap",
    "text-muted-foreground transition-colors outline-none select-none",
    "hover:bg-muted hover:text-foreground",
    "data-[state=on]:bg-muted data-[state=on]:text-foreground",
    "focus-visible:ring-3 focus-visible:ring-ring/30",
    "disabled:pointer-events-none disabled:opacity-50",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  ],
  {
    variants: {
      variant: {
        default: "bg-transparent",
        outline: "border border-border bg-background shadow-xs",
      },
      size: {
        default: "h-8 min-w-8 px-2",
        sm: "h-7 min-w-7 px-1.5",
        lg: "h-9 min-w-9 px-2.5",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

type ToggleVariantProps = VariantProps<typeof toggleVariants>;

type ToggleProps = ComponentProps<typeof TogglePrimitive.Root> & ToggleVariantProps;

function Toggle(props: ToggleProps) {
  const [local, rest] = splitProps(props, ["class", "variant", "size"]);
  return (
    <TogglePrimitive.Root
      data-slot="toggle"
      class={cn(
        toggleVariants({ variant: local.variant, size: local.size }),
        local.class,
      )}
      {...rest}
    />
  );
}

/** Renders its children only while on; `fallback` while off. */
const ToggleIndicator = TogglePrimitive.Indicator;
const ToggleContext = TogglePrimitive.Context;

export { Toggle, ToggleIndicator, ToggleContext, toggleVariants };
export type { ToggleProps, ToggleVariantProps };
export { useToggle, useToggleContext } from "@ark-ui/solid/toggle";
