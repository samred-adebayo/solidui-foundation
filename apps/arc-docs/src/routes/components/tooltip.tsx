import { createFileRoute } from "@tanstack/solid-router";
import InfoIcon from "lucide-solid/icons/info";

import { Button } from "@/components/ui/button";
import { Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip";
import { Example, PreviewPage } from "@/docs/preview";

export const Route = createFileRoute("/components/tooltip")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <PreviewPage name="tooltip">
      <Example class="flex flex-wrap items-center gap-4" title="Basic">
        <Tooltip>
          <TooltipTrigger>Hover me</TooltipTrigger>
          <TooltipContent>This is a tooltip</TooltipContent>
        </Tooltip>
      </Example>

      <Example
        class="flex flex-wrap items-center gap-4"
        title="Wrapping a button (asChild)"
      >
        <Tooltip>
          <TooltipTrigger
            asChild={(props) => (
              <Button variant="ghost" size="icon-sm" {...props()}>
                <InfoIcon />
              </Button>
            )}
          />
          <TooltipContent>More information</TooltipContent>
        </Tooltip>
      </Example>

      <Example class="flex flex-wrap items-center gap-4" title="Placements">
        <Tooltip positioning={{ placement: "top" }}>
          <TooltipTrigger
            asChild={(p) => (
              <Button variant="outline" size="sm" {...p()}>
                Top
              </Button>
            )}
          />
          <TooltipContent>Top placement</TooltipContent>
        </Tooltip>
        <Tooltip positioning={{ placement: "right" }}>
          <TooltipTrigger
            asChild={(p) => (
              <Button variant="outline" size="sm" {...p()}>
                Right
              </Button>
            )}
          />
          <TooltipContent>Right placement</TooltipContent>
        </Tooltip>
        <Tooltip positioning={{ placement: "bottom" }}>
          <TooltipTrigger
            asChild={(p) => (
              <Button variant="outline" size="sm" {...p()}>
                Bottom
              </Button>
            )}
          />
          <TooltipContent>Bottom placement</TooltipContent>
        </Tooltip>
        <Tooltip positioning={{ placement: "left" }}>
          <TooltipTrigger
            asChild={(p) => (
              <Button variant="outline" size="sm" {...p()}>
                Left
              </Button>
            )}
          />
          <TooltipContent>Left placement</TooltipContent>
        </Tooltip>
      </Example>

      <Example class="flex flex-wrap items-center gap-4" title="No delay">
        <Tooltip openDelay={0}>
          <TooltipTrigger
            asChild={(p) => (
              <Button variant="outline" size="sm" {...p()}>
                Instant
              </Button>
            )}
          />
          <TooltipContent>Opens immediately</TooltipContent>
        </Tooltip>
      </Example>
    </PreviewPage>
  );
}
