import { createFileRoute } from "@tanstack/solid-router";
import LayoutGridIcon from "lucide-solid/icons/layout-grid";
import ListIcon from "lucide-solid/icons/list";
import { createSignal } from "solid-js";

import { SegmentGroup, SegmentGroupItem } from "@/components/ui/segment-group";
import { Example, PreviewPage } from "@/docs/preview";

export const Route = createFileRoute("/components/segment-group")({
  component: RouteComponent,
});

function RouteComponent() {
  const [range, setRange] = createSignal<string | null>("week");
  return (
    <PreviewPage name="segment-group">
      <Example title="Basic" description={`Selected: ${range()}`}>
        <SegmentGroup value={range()} onValueChange={(e) => setRange(e.value)}>
          <SegmentGroupItem value="day">Day</SegmentGroupItem>
          <SegmentGroupItem value="week">Week</SegmentGroupItem>
          <SegmentGroupItem value="month">Month</SegmentGroupItem>
          <SegmentGroupItem value="year">Year</SegmentGroupItem>
        </SegmentGroup>
      </Example>

      <Example title="With icons">
        <SegmentGroup defaultValue="grid">
          <SegmentGroupItem value="list">
            <ListIcon /> List
          </SegmentGroupItem>
          <SegmentGroupItem value="grid">
            <LayoutGridIcon /> Grid
          </SegmentGroupItem>
        </SegmentGroup>
      </Example>

      <Example title="Disabled item">
        <SegmentGroup defaultValue="free">
          <SegmentGroupItem value="free">Free</SegmentGroupItem>
          <SegmentGroupItem value="pro">Pro</SegmentGroupItem>
          <SegmentGroupItem value="team" disabled>
            Team
          </SegmentGroupItem>
        </SegmentGroup>
      </Example>

      <Example title="Vertical">
        <SegmentGroup orientation="vertical" defaultValue="general">
          <SegmentGroupItem value="general">General</SegmentGroupItem>
          <SegmentGroupItem value="billing">Billing</SegmentGroupItem>
          <SegmentGroupItem value="members">Members</SegmentGroupItem>
        </SegmentGroup>
      </Example>
    </PreviewPage>
  );
}
