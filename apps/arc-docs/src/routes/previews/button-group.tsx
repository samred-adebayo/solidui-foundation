import { createFileRoute } from "@tanstack/solid-router";
import TextAlignCenterIcon from "lucide-solid/icons/text-align-center";
import TextAlignEndIcon from "lucide-solid/icons/text-align-end";
import TextAlignStartIcon from "lucide-solid/icons/text-align-start";

import { Button } from "@/components/ui/button";
import { ButtonGroup, ButtonGroupSeparator } from "@/components/ui/button-group";
import { PreviewPage } from "@/docs/preview";

export const Route = createFileRoute("/previews/button-group")({
  component: RouteComponent,
});

function Section(props: { title: string; children: any }) {
  return (
    <div class="flex flex-col gap-3">
      <p class="text-xs font-medium tracking-wide text-muted-foreground uppercase">
        {props.title}
      </p>
      <div class="flex flex-wrap items-center gap-4">{props.children}</div>
    </div>
  );
}

function RouteComponent() {
  return (
    <PreviewPage name="button-group">
      <Section title="Shared size">
        <ButtonGroup>
          <Button variant="outline">Cancel</Button>
          <Button variant="outline">Save</Button>
        </ButtonGroup>

        <ButtonGroup size="xs" variant="outline">
          <Button>Cancel</Button>
          <Button>Save</Button>
        </ButtonGroup>
      </Section>

      <Section title="Shared variant (child can still override)">
        <ButtonGroup variant="outline">
          <Button>One</Button>
          <Button>Two</Button>
          <Button variant="brand">Three (override)</Button>
        </ButtonGroup>
      </Section>

      <Section title="Icon group">
        <ButtonGroup variant="outline" size="icon-sm">
          <Button>
            <TextAlignStartIcon />
          </Button>
          <Button>
            <TextAlignCenterIcon />
          </Button>
          <Button>
            <TextAlignEndIcon />
          </Button>
        </ButtonGroup>
      </Section>

      <Section title="Segmented control (gap-0 + merged borders)">
        <ButtonGroup variant="ghost" size="sm">
          <Button>Week</Button>
          <ButtonGroupSeparator />
          <Button>Month</Button>
        </ButtonGroup>
      </Section>
    </PreviewPage>
  );
}
