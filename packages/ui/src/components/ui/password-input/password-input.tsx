/**
 * PasswordInput — Ark UI's password machine: a text field with a
 * show/hide toggle that keeps autocomplete and password managers working.
 *
 * Usage:
 *   <PasswordInput>
 *     <PasswordInputLabel>Password</PasswordInputLabel>
 *     <PasswordInputControl>
 *       <PasswordInputInput placeholder="••••••••" />
 *       <PasswordInputVisibilityTrigger />
 *     </PasswordInputControl>
 *   </PasswordInput>
 */
import { PasswordInput as PasswordInputPrimitive } from "@ark-ui/solid/password-input";
import EyeIcon from "lucide-solid/icons/eye";
import EyeOffIcon from "lucide-solid/icons/eye-off";
import { type ComponentProps, splitProps } from "solid-js";

import { cn } from "@/lib/utils";

const rootClass = "flex w-full flex-col gap-1.5";

function PasswordInput(props: ComponentProps<typeof PasswordInputPrimitive.Root>) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <PasswordInputPrimitive.Root
      data-slot="password-input"
      class={cn(rootClass, local.class)}
      {...rest}
    />
  );
}

/** Pair with `usePasswordInput()` to drive it from outside. */
function PasswordInputRootProvider(
  props: ComponentProps<typeof PasswordInputPrimitive.RootProvider>,
) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <PasswordInputPrimitive.RootProvider
      data-slot="password-input"
      class={cn(rootClass, local.class)}
      {...rest}
    />
  );
}

function PasswordInputLabel(props: ComponentProps<typeof PasswordInputPrimitive.Label>) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <PasswordInputPrimitive.Label
      data-slot="password-input-label"
      class={cn(
        "text-sm leading-none font-medium select-none data-disabled:opacity-50",
        local.class,
      )}
      {...rest}
    />
  );
}

function PasswordInputControl(
  props: ComponentProps<typeof PasswordInputPrimitive.Control>,
) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <PasswordInputPrimitive.Control
      data-slot="password-input-control"
      class={cn(
        "flex h-9 w-full items-center overflow-hidden rounded-md border border-border bg-popover",
        "focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/20",
        "data-invalid:border-destructive data-invalid:focus-within:ring-destructive/20",
        "data-disabled:cursor-not-allowed data-disabled:opacity-50",
        local.class,
      )}
      {...rest}
    />
  );
}

function PasswordInputInput(props: ComponentProps<typeof PasswordInputPrimitive.Input>) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <PasswordInputPrimitive.Input
      data-slot="password-input-input"
      class={cn(
        "h-full min-w-0 flex-1 bg-transparent px-3 text-sm text-foreground outline-none",
        "placeholder:text-muted-foreground disabled:cursor-not-allowed",
        local.class,
      )}
      {...rest}
    />
  );
}

/** Eye toggle. Defaults to eye / eye-off icons; pass children to override. */
function PasswordInputVisibilityTrigger(
  props: ComponentProps<typeof PasswordInputPrimitive.VisibilityTrigger>,
) {
  const [local, rest] = splitProps(props, ["class", "children"]);
  return (
    <PasswordInputPrimitive.VisibilityTrigger
      data-slot="password-input-visibility-trigger"
      class={cn(
        "mr-1 flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors",
        "hover:bg-muted hover:text-foreground",
        "focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:outline-none",
        "data-disabled:pointer-events-none",
        "[&_svg]:size-4",
        local.class,
      )}
      {...rest}
    >
      {local.children ?? (
        <PasswordInputPrimitive.Indicator fallback={<EyeOffIcon />}>
          <EyeIcon />
        </PasswordInputPrimitive.Indicator>
      )}
    </PasswordInputPrimitive.VisibilityTrigger>
  );
}

const PasswordInputIndicator = PasswordInputPrimitive.Indicator;
const PasswordInputContext = PasswordInputPrimitive.Context;

export {
  PasswordInput,
  PasswordInputRootProvider,
  PasswordInputLabel,
  PasswordInputControl,
  PasswordInputInput,
  PasswordInputVisibilityTrigger,
  PasswordInputIndicator,
  PasswordInputContext,
};
export { usePasswordInput, usePasswordInputContext } from "@ark-ui/solid/password-input";
