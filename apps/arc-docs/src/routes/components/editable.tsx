import { createFileRoute } from "@tanstack/solid-router";

import {
  Editable,
  EditableArea,
  EditableControl,
  EditableInput,
  EditableLabel,
  EditablePreview,
} from "@/components/ui/editable";
import { Example, PreviewPage } from "@/docs/preview";

export const Route = createFileRoute("/components/editable")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <PreviewPage name="editable">
      <Example
        title="Click to edit"
        description="Enter saves, Escape cancels, blur saves."
        class="w-full max-w-xs"
      >
        <Editable defaultValue="Q3 roadmap" placeholder="Untitled">
          <EditableArea>
            <EditableInput />
            <EditablePreview />
          </EditableArea>
        </Editable>
      </Example>

      <Example title="With controls" class="w-full max-w-xs">
        <Editable
          defaultValue="Ada Lovelace"
          activationMode="dblclick"
          submitMode="enter"
        >
          <EditableLabel>Display name</EditableLabel>
          <div class="flex items-center gap-2">
            <EditableArea class="flex-1">
              <EditableInput />
              <EditablePreview />
            </EditableArea>
            <EditableControl />
          </div>
        </Editable>
      </Example>

      <Example title="Placeholder" class="w-full max-w-xs">
        <Editable placeholder="Add a description…">
          <EditableArea>
            <EditableInput />
            <EditablePreview />
          </EditableArea>
        </Editable>
      </Example>
    </PreviewPage>
  );
}
