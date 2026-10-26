/**
 * Editable — text that turns into an input on click/focus/double-click
 * (Ark UI editable). Enter submits, Escape cancels.
 *
 * Usage:
 *   <Editable defaultValue="Untitled board" placeholder="Name this board">
 *     <EditableArea>
 *       <EditableInput />
 *       <EditablePreview />
 *     </EditableArea>
 *   </Editable>
 *
 *   // With explicit controls
 *   <Editable activationMode="dblclick" submitMode="none">
 *     <EditableLabel>Title</EditableLabel>
 *     <EditableArea>…</EditableArea>
 *     <EditableControl />
 *   </Editable>
 */
import { Editable as EditablePrimitive } from "@ark-ui/solid/editable";
import CheckIcon from "lucide-solid/icons/check";
import PencilIcon from "lucide-solid/icons/pencil";
import XIcon from "lucide-solid/icons/x";
import { type ComponentProps, splitProps } from "solid-js";

import { buttonVariants } from "@/components/ui/button/button";
import { cn } from "@/lib/utils";

const rootClass = "flex w-full flex-col gap-1.5 data-disabled:opacity-50";

function Editable(props: ComponentProps<typeof EditablePrimitive.Root>) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <EditablePrimitive.Root
      data-slot="editable"
      class={cn(rootClass, local.class)}
      {...rest}
    />
  );
}

/** Pair with `useEditable()` to drive it from outside. */
function EditableRootProvider(
  props: ComponentProps<typeof EditablePrimitive.RootProvider>,
) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <EditablePrimitive.RootProvider
      data-slot="editable"
      class={cn(rootClass, local.class)}
      {...rest}
    />
  );
}

function EditableLabel(props: ComponentProps<typeof EditablePrimitive.Label>) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <EditablePrimitive.Label
      data-slot="editable-label"
      class={cn("text-sm leading-none font-medium", local.class)}
      {...rest}
    />
  );
}

function EditableArea(props: ComponentProps<typeof EditablePrimitive.Area>) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <EditablePrimitive.Area
      data-slot="editable-area"
      class={cn("relative flex items-center", local.class)}
      {...rest}
    />
  );
}

// Preview and input share box metrics so toggling doesn't shift layout.
const fieldBox =
  "h-8 w-full min-w-0 rounded-md border px-2 text-sm leading-8 text-foreground";

function EditableInput(props: ComponentProps<typeof EditablePrimitive.Input>) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <EditablePrimitive.Input
      data-slot="editable-input"
      class={cn(
        fieldBox,
        "border-ring bg-popover ring-3 ring-ring/20 outline-none",
        local.class,
      )}
      {...rest}
    />
  );
}

function EditablePreview(props: ComponentProps<typeof EditablePrimitive.Preview>) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <EditablePrimitive.Preview
      data-slot="editable-preview"
      class={cn(
        fieldBox,
        "cursor-text truncate border-transparent transition-colors hover:bg-muted",
        "data-placeholder-shown:text-muted-foreground",
        "data-disabled:cursor-not-allowed data-disabled:hover:bg-transparent",
        local.class,
      )}
      {...rest}
    />
  );
}

/**
 * Edit / save / cancel buttons. With no children, shows the edit trigger
 * while previewing and save + cancel while editing.
 */
function EditableControl(props: ComponentProps<typeof EditablePrimitive.Control>) {
  const [local, rest] = splitProps(props, ["class", "children"]);
  return (
    <EditablePrimitive.Control
      data-slot="editable-control"
      class={cn("flex items-center gap-1.5", local.class)}
      {...rest}
    >
      {local.children ?? (
        <EditablePrimitive.Context>
          {(editable) =>
            editable().editing ? (
              <>
                <EditableSubmitTrigger />
                <EditableCancelTrigger />
              </>
            ) : (
              <EditableEditTrigger />
            )
          }
        </EditablePrimitive.Context>
      )}
    </EditablePrimitive.Control>
  );
}

const iconButton = buttonVariants({ variant: "outline", size: "icon-sm" });

function EditableEditTrigger(
  props: ComponentProps<typeof EditablePrimitive.EditTrigger>,
) {
  const [local, rest] = splitProps(props, ["class", "children"]);
  return (
    <EditablePrimitive.EditTrigger
      data-slot="editable-edit-trigger"
      aria-label="Edit"
      class={cn(iconButton, local.class)}
      {...rest}
    >
      {local.children ?? <PencilIcon />}
    </EditablePrimitive.EditTrigger>
  );
}

function EditableSubmitTrigger(
  props: ComponentProps<typeof EditablePrimitive.SubmitTrigger>,
) {
  const [local, rest] = splitProps(props, ["class", "children"]);
  return (
    <EditablePrimitive.SubmitTrigger
      data-slot="editable-submit-trigger"
      aria-label="Save"
      class={cn(iconButton, local.class)}
      {...rest}
    >
      {local.children ?? <CheckIcon />}
    </EditablePrimitive.SubmitTrigger>
  );
}

function EditableCancelTrigger(
  props: ComponentProps<typeof EditablePrimitive.CancelTrigger>,
) {
  const [local, rest] = splitProps(props, ["class", "children"]);
  return (
    <EditablePrimitive.CancelTrigger
      data-slot="editable-cancel-trigger"
      aria-label="Cancel"
      class={cn(iconButton, local.class)}
      {...rest}
    >
      {local.children ?? <XIcon />}
    </EditablePrimitive.CancelTrigger>
  );
}

const EditableContext = EditablePrimitive.Context;

export {
  Editable,
  EditableRootProvider,
  EditableLabel,
  EditableArea,
  EditableInput,
  EditablePreview,
  EditableControl,
  EditableEditTrigger,
  EditableSubmitTrigger,
  EditableCancelTrigger,
  EditableContext,
};
export { useEditable, useEditableContext } from "@ark-ui/solid/editable";
