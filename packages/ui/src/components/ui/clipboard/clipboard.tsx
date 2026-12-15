/**
 * Clipboard — copy a value with feedback (Ark UI clipboard).
 *
 * Usage:
 *   // Read-only input + copy button
 *   <Clipboard value="https://example.com">
 *     <ClipboardLabel>Share link</ClipboardLabel>
 *     <ClipboardControl>
 *       <ClipboardInput />
 *       <ClipboardTrigger />
 *     </ClipboardControl>
 *   </Clipboard>
 *
 *   // Just a button
 *   <Clipboard value={token()}><ClipboardTrigger /></Clipboard>
 */
import { Clipboard as ClipboardPrimitive } from "@ark-ui/solid/clipboard";
import CheckIcon from "lucide-solid/icons/check";
import CopyIcon from "lucide-solid/icons/copy";
import { type ComponentProps, children, splitProps } from "solid-js";

import { buttonVariants } from "@/components/ui/button/button";
import { cn } from "@/lib/utils";

const rootClass = "flex w-full flex-col gap-1.5";

function Clipboard(props: ComponentProps<typeof ClipboardPrimitive.Root>) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <ClipboardPrimitive.Root
      data-slot="clipboard"
      class={cn(rootClass, local.class)}
      {...rest}
    />
  );
}

/** Pair with `useClipboard()` to drive it from outside. */
function ClipboardRootProvider(
  props: ComponentProps<typeof ClipboardPrimitive.RootProvider>,
) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <ClipboardPrimitive.RootProvider
      data-slot="clipboard"
      class={cn(rootClass, local.class)}
      {...rest}
    />
  );
}

function ClipboardLabel(props: ComponentProps<typeof ClipboardPrimitive.Label>) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <ClipboardPrimitive.Label
      data-slot="clipboard-label"
      class={cn("text-sm leading-none font-medium", local.class)}
      {...rest}
    />
  );
}

function ClipboardControl(props: ComponentProps<typeof ClipboardPrimitive.Control>) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <ClipboardPrimitive.Control
      data-slot="clipboard-control"
      class={cn("flex items-center gap-2", local.class)}
      {...rest}
    />
  );
}

function ClipboardInput(props: ComponentProps<typeof ClipboardPrimitive.Input>) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <ClipboardPrimitive.Input
      data-slot="clipboard-input"
      class={cn(
        "flex h-8 w-full min-w-0 rounded-md border border-border bg-muted/50 px-3 font-mono text-xs text-foreground outline-none",
        "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/20",
        local.class,
      )}
      {...rest}
    />
  );
}

/** Copy button. Swaps to a check while `copied`; pass children to override. */
function ClipboardTrigger(props: ComponentProps<typeof ClipboardPrimitive.Trigger>) {
  const [local, rest] = splitProps(props, ["class", "children"]);
  // Resolve children once: each read of `local.children` builds the elements
  // again, and the extra copies break hydration when the page is server-rendered.
  const content = children(() => local.children);
  return (
    <ClipboardPrimitive.Trigger
      data-slot="clipboard-trigger"
      aria-label={content() ? undefined : "Copy to clipboard"}
      class={cn(
        // Icon-sized for the default glyph; regular width for custom content.
        buttonVariants({
          variant: "outline",
          size: content() ? "default" : "icon",
        }),
        "data-copied:text-success",
        local.class,
      )}
      {...rest}
    >
      {content() ?? (
        <ClipboardPrimitive.Indicator copied={<CheckIcon />}>
          <CopyIcon />
        </ClipboardPrimitive.Indicator>
      )}
    </ClipboardPrimitive.Trigger>
  );
}

const ClipboardIndicator = ClipboardPrimitive.Indicator;
const ClipboardValueText = ClipboardPrimitive.ValueText;
const ClipboardContext = ClipboardPrimitive.Context;

export {
  Clipboard,
  ClipboardRootProvider,
  ClipboardLabel,
  ClipboardControl,
  ClipboardInput,
  ClipboardTrigger,
  ClipboardIndicator,
  ClipboardValueText,
  ClipboardContext,
};
export { useClipboard, useClipboardContext } from "@ark-ui/solid/clipboard";
