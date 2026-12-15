import { createFileRoute } from "@tanstack/solid-router";
import BoldIcon from "lucide-solid/icons/bold";
import ItalicIcon from "lucide-solid/icons/italic";
import StarIcon from "lucide-solid/icons/star";
import UnderlineIcon from "lucide-solid/icons/underline";
import { createSignal } from "solid-js";

import { Toggle, ToggleIndicator } from "@/components/ui/toggle";
import { Example, PreviewPage } from "@/docs/preview";

export const Route = createFileRoute("/components/toggle")({
  component: RouteComponent,
});

function RouteComponent() {
  const [starred, setStarred] = createSignal(false);
  return (
    <PreviewPage name="toggle">
      <Example title="Default">
        <Toggle aria-label="Bold">
          <BoldIcon />
        </Toggle>
        <Toggle aria-label="Italic" defaultPressed>
          <ItalicIcon />
        </Toggle>
        <Toggle aria-label="Underline" disabled>
          <UnderlineIcon />
        </Toggle>
      </Example>

      <Example title="Outline">
        <Toggle variant="outline" aria-label="Bold">
          <BoldIcon />
        </Toggle>
        <Toggle variant="outline">
          <ItalicIcon /> Italic
        </Toggle>
      </Example>

      <Example title="Sizes">
        <Toggle size="sm" variant="outline" aria-label="Small">
          <BoldIcon />
        </Toggle>
        <Toggle variant="outline" aria-label="Default">
          <BoldIcon />
        </Toggle>
        <Toggle size="lg" variant="outline" aria-label="Large">
          <BoldIcon />
        </Toggle>
      </Example>

      <Example
        title="Controlled + indicator"
        description="ToggleIndicator swaps content by state."
      >
        <Toggle variant="outline" pressed={starred()} onPressedChange={setStarred}>
          <StarIcon class={starred() ? "fill-current text-warning" : ""} />
          <ToggleIndicator fallback="Star">Starred</ToggleIndicator>
        </Toggle>
      </Example>
    </PreviewPage>
  );
}
