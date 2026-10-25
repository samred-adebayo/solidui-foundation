import { createFileRoute } from "@tanstack/solid-router";

import { Splitter, SplitterPanel, SplitterResizeTrigger } from "@/components/ui/splitter";
import { Example, PreviewPage } from "@/docs/preview";

export const Route = createFileRoute("/previews/splitter")({
  component: RouteComponent,
});

const panel = "flex h-full items-center justify-center p-6 text-sm font-medium";

function RouteComponent() {
  return (
    <PreviewPage name="splitter">
      <Example title="Horizontal" class="block">
        <div class="h-48 max-w-lg rounded-lg border border-border">
          <Splitter
            panels={[
              { id: "a", minSize: 20 },
              { id: "b", minSize: 20 },
            ]}
            defaultSize={[50, 50]}
          >
            <SplitterPanel id="a" class={panel}>
              One
            </SplitterPanel>
            <SplitterResizeTrigger id="a:b" />
            <SplitterPanel id="b" class={panel}>
              Two
            </SplitterPanel>
          </Splitter>
        </div>
      </Example>

      <Example title="With handle, nested" class="block">
        <div class="h-64 max-w-lg rounded-lg border border-border">
          <Splitter
            panels={[{ id: "side", minSize: 20 }, { id: "main" }]}
            defaultSize={[30, 70]}
          >
            <SplitterPanel id="side" class={panel}>
              Sidebar
            </SplitterPanel>
            <SplitterResizeTrigger id="side:main" withHandle />
            <SplitterPanel id="main">
              <Splitter
                orientation="vertical"
                panels={[
                  { id: "top", minSize: 20 },
                  { id: "bottom", minSize: 20 },
                ]}
                defaultSize={[60, 40]}
              >
                <SplitterPanel id="top" class={panel}>
                  Editor
                </SplitterPanel>
                <SplitterResizeTrigger id="top:bottom" withHandle />
                <SplitterPanel id="bottom" class={panel}>
                  Terminal
                </SplitterPanel>
              </Splitter>
            </SplitterPanel>
          </Splitter>
        </div>
      </Example>
    </PreviewPage>
  );
}
