import { createFileRoute } from "@tanstack/solid-router";
import { createSignal, For } from "solid-js";

import { Button } from "@/components/ui/button";
import {
  FloatingPanel,
  FloatingPanelBody,
  FloatingPanelContent,
  FloatingPanelHeader,
  FloatingPanelTitle,
  FloatingPanelTrigger,
} from "@/components/ui/floating-panel";
import { Example, PreviewPage } from "@/docs/preview";

export const Route = createFileRoute("/components/floating-panel")({
  component: RouteComponent,
});

const regions = ["eu-west-1", "us-east-1", "ap-south-1"];

function RouteComponent() {
  const [open, setOpen] = createSignal(false);
  const [size, setSize] = createSignal({ width: 360, height: 220 });

  return (
    <PreviewPage name="floating-panel">
      <Example
        title="Basic"
        description="Drag it by the header, or focus it and use the arrow keys. Resize it from any edge or corner."
      >
        <FloatingPanel closeOnEscape minSize={{ width: 240, height: 140 }}>
          <FloatingPanelTrigger
            asChild={(p) => (
              <Button variant="outline" {...p()}>
                Open notes
              </Button>
            )}
          />
          <FloatingPanelContent>
            <FloatingPanelHeader>
              <FloatingPanelTitle>Incident notes</FloatingPanelTitle>
            </FloatingPanelHeader>
            <FloatingPanelBody>
              Checkout timed out in eu-west-1 at 14:02. The page behind this panel still
              works while it is open.
            </FloatingPanelBody>
          </FloatingPanelContent>
        </FloatingPanel>
      </Example>

      <Example
        title="Controlled"
        description="Hold whether it is open, and its size, in your own state."
        class="flex flex-wrap items-center gap-3"
      >
        <Button variant="outline" onClick={() => setOpen(!open())}>
          {open() ? "Close" : "Open"} log
        </Button>
        <span class="text-sm text-muted-foreground tabular-nums">
          {Math.round(size().width)} × {Math.round(size().height)}
        </span>
        <FloatingPanel
          open={open()}
          onOpenChange={(details) => setOpen(details.open)}
          size={size()}
          onSizeChange={(details) => setSize(details.size)}
          minSize={{ width: 240, height: 140 }}
        >
          <FloatingPanelContent>
            <FloatingPanelHeader>
              <FloatingPanelTitle>Check log</FloatingPanelTitle>
            </FloatingPanelHeader>
            <FloatingPanelBody>Resize me and watch the numbers change.</FloatingPanelBody>
          </FloatingPanelContent>
        </FloatingPanel>
      </Example>

      <Example
        title="Beside the trigger"
        description="It opens in the middle of the screen unless you say where."
      >
        <FloatingPanel
          defaultSize={{ width: 280, height: 160 }}
          getAnchorPosition={({ triggerRect }) => ({
            x: triggerRect?.left ?? 16,
            y: (triggerRect?.bottom ?? 8) + 8,
          })}
        >
          <FloatingPanelTrigger
            asChild={(p) => (
              <Button variant="outline" {...p()}>
                Open below
              </Button>
            )}
          />
          <FloatingPanelContent>
            <FloatingPanelHeader>
              <FloatingPanelTitle>Check interval</FloatingPanelTitle>
            </FloatingPanelHeader>
            <FloatingPanelBody>Ping every 30 seconds.</FloatingPanelBody>
          </FloatingPanelContent>
        </FloatingPanel>
      </Example>

      <Example
        title="Fixed size"
        description="It can be moved but not resized, so it has no minimize or maximize button."
      >
        <FloatingPanel resizable={false} defaultSize={{ width: 280, height: 140 }}>
          <FloatingPanelTrigger
            asChild={(p) => (
              <Button variant="outline" {...p()}>
                Open status
              </Button>
            )}
          />
          <FloatingPanelContent>
            <FloatingPanelHeader>
              <FloatingPanelTitle>Status</FloatingPanelTitle>
            </FloatingPanelHeader>
            <FloatingPanelBody>All checks passing.</FloatingPanelBody>
          </FloatingPanelContent>
        </FloatingPanel>
      </Example>

      <Example
        title="Several panels"
        description="The one you last used comes to the front."
        class="flex flex-wrap gap-3"
      >
        <For each={regions}>
          {(region, index) => (
            <FloatingPanel
              defaultSize={{ width: 280, height: 180 }}
              defaultPosition={{ x: 40 + index() * 48, y: 120 + index() * 48 }}
            >
              <FloatingPanelTrigger
                asChild={(p) => (
                  <Button variant="outline" {...p()}>
                    {region}
                  </Button>
                )}
              />
              <FloatingPanelContent>
                <FloatingPanelHeader>
                  <FloatingPanelTitle>{region}</FloatingPanelTitle>
                </FloatingPanelHeader>
                <FloatingPanelBody>Last check passed in 182 ms.</FloatingPanelBody>
              </FloatingPanelContent>
            </FloatingPanel>
          )}
        </For>
      </Example>
    </PreviewPage>
  );
}
