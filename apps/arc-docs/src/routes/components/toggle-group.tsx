import { createFileRoute } from "@tanstack/solid-router";
import BoldIcon from "lucide-solid/icons/bold";
import ItalicIcon from "lucide-solid/icons/italic";
import AlignCenterIcon from "lucide-solid/icons/text-align-center";
import AlignRightIcon from "lucide-solid/icons/text-align-end";
import AlignLeftIcon from "lucide-solid/icons/text-align-start";
import UnderlineIcon from "lucide-solid/icons/underline";

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Example, PreviewPage } from "@/docs/preview";

export const Route = createFileRoute("/components/toggle-group")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <PreviewPage name="toggle-group">
      <Example title="Single (default)">
        <ToggleGroup defaultValue={["left"]}>
          <ToggleGroupItem value="left" aria-label="Align left">
            <AlignLeftIcon />
          </ToggleGroupItem>
          <ToggleGroupItem value="center" aria-label="Align center">
            <AlignCenterIcon />
          </ToggleGroupItem>
          <ToggleGroupItem value="right" aria-label="Align right">
            <AlignRightIcon />
          </ToggleGroupItem>
        </ToggleGroup>
      </Example>

      <Example
        title="Multiple, outline"
        description="Outline items fuse into one segmented control."
      >
        <ToggleGroup multiple variant="outline" defaultValue={["bold"]}>
          <ToggleGroupItem value="bold" aria-label="Bold">
            <BoldIcon />
          </ToggleGroupItem>
          <ToggleGroupItem value="italic" aria-label="Italic">
            <ItalicIcon />
          </ToggleGroupItem>
          <ToggleGroupItem value="underline" aria-label="Underline">
            <UnderlineIcon />
          </ToggleGroupItem>
        </ToggleGroup>
      </Example>

      <Example title="Small with labels">
        <ToggleGroup size="sm" variant="outline" defaultValue={["week"]}>
          <ToggleGroupItem value="day">Day</ToggleGroupItem>
          <ToggleGroupItem value="week">Week</ToggleGroupItem>
          <ToggleGroupItem value="month">Month</ToggleGroupItem>
        </ToggleGroup>
      </Example>

      <Example title="Vertical">
        <ToggleGroup orientation="vertical" variant="outline" defaultValue={["center"]}>
          <ToggleGroupItem value="left">
            <AlignLeftIcon /> Left
          </ToggleGroupItem>
          <ToggleGroupItem value="center">
            <AlignCenterIcon /> Center
          </ToggleGroupItem>
          <ToggleGroupItem value="right">
            <AlignRightIcon /> Right
          </ToggleGroupItem>
        </ToggleGroup>
      </Example>
    </PreviewPage>
  );
}
