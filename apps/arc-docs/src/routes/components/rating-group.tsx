import { createFileRoute } from "@tanstack/solid-router";
import HeartIcon from "lucide-solid/icons/heart";
import { createSignal } from "solid-js";

import {
  RatingGroup,
  RatingGroupControl,
  RatingGroupLabel,
} from "@/components/ui/rating-group";
import { Example, PreviewPage } from "@/docs/preview";

export const Route = createFileRoute("/components/rating-group")({
  component: RouteComponent,
});

function RouteComponent() {
  const [value, setValue] = createSignal(3);
  return (
    <PreviewPage name="rating-group">
      <Example title="Basic" description={`Value: ${value()}`}>
        <RatingGroup value={value()} onValueChange={(e) => setValue(e.value)}>
          <RatingGroupLabel>Rate your stay</RatingGroupLabel>
          <RatingGroupControl />
        </RatingGroup>
      </Example>

      <Example title="Half steps">
        <RatingGroup allowHalf defaultValue={3.5}>
          <RatingGroupControl />
        </RatingGroup>
      </Example>

      <Example title="Read-only">
        <RatingGroup readOnly defaultValue={4} count={5}>
          <RatingGroupControl />
        </RatingGroup>
      </Example>

      <Example title="Custom icon">
        <RatingGroup defaultValue={2}>
          <RatingGroupControl
            icon={<HeartIcon />}
            class="[&_.text-warning]:text-destructive"
          />
        </RatingGroup>
      </Example>

      <Example title="Disabled">
        <RatingGroup disabled defaultValue={3}>
          <RatingGroupControl />
        </RatingGroup>
      </Example>
    </PreviewPage>
  );
}
