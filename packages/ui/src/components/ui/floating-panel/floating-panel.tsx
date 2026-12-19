import {
  FloatingPanel as FloatingPanelPrimitive,
  useFloatingPanelContext,
} from "@ark-ui/solid/floating-panel";
import MaximizeIcon from "lucide-solid/icons/maximize-2";
import RestoreIcon from "lucide-solid/icons/minimize-2";
import MinusIcon from "lucide-solid/icons/minus";
import XIcon from "lucide-solid/icons/x";
import {
  type ComponentProps,
  createEffect,
  createMemo,
  For,
  on,
  Show,
  splitProps,
} from "solid-js";
import { Portal } from "solid-js/web";

import { cn } from "@/lib/utils";

function FloatingPanel(props: ComponentProps<typeof FloatingPanelPrimitive.Root>) {
  return <FloatingPanelPrimitive.Root {...props} />;
}

function FloatingPanelTrigger(
  props: ComponentProps<typeof FloatingPanelPrimitive.Trigger>,
) {
  return <FloatingPanelPrimitive.Trigger data-slot="floating-panel-trigger" {...props} />;
}

/** Corners come last so they sit over the ends of the edges. */
const resizeAxes = ["n", "e", "s", "w", "ne", "se", "sw", "nw"] as const;

/** Ark sets each handle's place and cursor; these give it a size across the edge. */
const resizeClass = {
  n: "-mt-1 h-2",
  e: "-mr-1 w-2",
  s: "-mb-1 h-2",
  w: "-ml-1 w-2",
  ne: "-mt-1 -mr-1 size-4",
  se: "-mr-1 -mb-1 size-4",
  sw: "-mb-1 -ml-1 size-4",
  nw: "-mt-1 -ml-1 size-4",
};

function FloatingPanelContent(
  props: ComponentProps<typeof FloatingPanelPrimitive.Content>,
) {
  const [local, rest] = splitProps(props, ["class", "children"]);
  const panel = useFloatingPanelContext();

  // Ark fits a panel to the screen when it is resized but not when it opens, so
  // a wide one would start partly off a phone. Setting its own size fits it.
  // `on` a memo, or it would run again on every change, its own included.
  const open = createMemo(() => panel().open);
  createEffect(on(open, (isOpen) => isOpen && panel().setSize(panel().size)));

  return (
    <Portal>
      {/* Ark numbers open panels from 1 in an inline z-index, hence the `!`. This
          keeps that order, above sticky headers (40) and below dialogs (50). */}
      <FloatingPanelPrimitive.Positioner class="z-[min(40+var(--z-index,0),49)]!">
        {/* No closing animation: Ark resets the position as the panel closes, so
            it would be seen to jump. The outline is a ring because a border would
            cut into the header's height when minimized. */}
        <FloatingPanelPrimitive.Content
          data-slot="floating-panel-content"
          class={cn(
            "relative flex flex-col rounded-lg bg-popover text-sm text-popover-foreground shadow-lg ring-1 ring-border outline-none",
            "focus-visible:ring-2 focus-visible:ring-ring data-behind:shadow-sm data-maximized:rounded-none",
            "data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",
            local.class,
          )}
          {...rest}
        >
          {local.children}
          <For each={resizeAxes}>
            {(axis) => (
              <FloatingPanelPrimitive.ResizeTrigger
                axis={axis}
                data-slot="floating-panel-resize-trigger"
                class={cn("data-disabled:hidden", resizeClass[axis])}
              />
            )}
          </For>
        </FloatingPanelPrimitive.Content>
      </FloatingPanelPrimitive.Positioner>
    </Portal>
  );
}

const controlClass =
  "flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors outline-none hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring [&_svg]:size-4";

/** The bar the panel is dragged by, with the window buttons at its end. */
function FloatingPanelHeader(
  props: ComponentProps<typeof FloatingPanelPrimitive.Header> & {
    /** Draws the minimize, maximize and restore buttons. A panel with `resizable={false}` never has them. */
    showStageButtons?: boolean;
    /** Draws the close button. */
    showCloseButton?: boolean;
  },
) {
  const [local, rest] = splitProps(props, [
    "class",
    "children",
    "showStageButtons",
    "showCloseButton",
  ]);
  const panel = useFloatingPanelContext();
  return (
    <FloatingPanelPrimitive.DragTrigger
      data-slot="floating-panel-drag-trigger"
      class="shrink-0 data-disabled:cursor-default!"
    >
      <FloatingPanelPrimitive.Header
        data-slot="floating-panel-header"
        class={cn(
          "flex h-10 items-center gap-2 rounded-t-lg border-b border-border bg-muted/50 pr-1.5 pl-3",
          "data-maximized:rounded-none data-minimized:rounded-b-lg data-minimized:border-transparent",
          local.class,
        )}
        {...rest}
      >
        {local.children}
        <FloatingPanelPrimitive.Control
          data-slot="floating-panel-control"
          class="ml-auto flex shrink-0 items-center gap-0.5"
        >
          {/* Ark ignores these on a panel that can't be resized. */}
          <Show when={(local.showStageButtons ?? true) && panel().resizable}>
            <FloatingPanelPrimitive.StageTrigger stage="minimized" class={controlClass}>
              <MinusIcon />
            </FloatingPanelPrimitive.StageTrigger>
            <FloatingPanelPrimitive.StageTrigger stage="maximized" class={controlClass}>
              <MaximizeIcon />
            </FloatingPanelPrimitive.StageTrigger>
            <FloatingPanelPrimitive.StageTrigger stage="default" class={controlClass}>
              <RestoreIcon />
            </FloatingPanelPrimitive.StageTrigger>
          </Show>
          <Show when={local.showCloseButton ?? true}>
            <FloatingPanelPrimitive.CloseTrigger
              data-slot="floating-panel-close"
              class={controlClass}
            >
              <XIcon />
            </FloatingPanelPrimitive.CloseTrigger>
          </Show>
        </FloatingPanelPrimitive.Control>
      </FloatingPanelPrimitive.Header>
    </FloatingPanelPrimitive.DragTrigger>
  );
}

function FloatingPanelTitle(props: ComponentProps<typeof FloatingPanelPrimitive.Title>) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <FloatingPanelPrimitive.Title
      data-slot="floating-panel-title"
      class={cn("min-w-0 truncate font-medium", local.class)}
      {...rest}
    />
  );
}

/** Scrolls when its content is taller than the panel. */
function FloatingPanelBody(props: ComponentProps<typeof FloatingPanelPrimitive.Body>) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <FloatingPanelPrimitive.Body
      data-slot="floating-panel-body"
      class={cn("min-h-0 flex-1 overflow-auto p-3", local.class)}
      {...rest}
    />
  );
}

/** For a close button of your own, in the body for example. */
function FloatingPanelClose(
  props: ComponentProps<typeof FloatingPanelPrimitive.CloseTrigger>,
) {
  return (
    <FloatingPanelPrimitive.CloseTrigger data-slot="floating-panel-close" {...props} />
  );
}

/** Pair with `useFloatingPanel()` to control it from outside. */
const FloatingPanelRootProvider = FloatingPanelPrimitive.RootProvider;
const FloatingPanelContext = FloatingPanelPrimitive.Context;

export {
  FloatingPanel,
  FloatingPanelRootProvider,
  FloatingPanelTrigger,
  FloatingPanelContent,
  FloatingPanelHeader,
  FloatingPanelTitle,
  FloatingPanelBody,
  FloatingPanelClose,
  FloatingPanelContext,
};
export { useFloatingPanel, useFloatingPanelContext } from "@ark-ui/solid/floating-panel";
