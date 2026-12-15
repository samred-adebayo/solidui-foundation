import { createFileRoute } from "@tanstack/solid-router";
import { For } from "solid-js";

import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Example, PreviewPage } from "@/docs/preview";

export const Route = createFileRoute("/components/scroll-area")({
  component: RouteComponent,
});

const tags = Array.from({ length: 40 }, (_, i) => `v1.2.0-beta.${40 - i}`);

const works = [
  { artist: "Ornella Binni", hue: 20 },
  { artist: "Tom Byrom", hue: 80 },
  { artist: "Vladimir Malyav", hue: 140 },
  { artist: "Anna Kim", hue: 200 },
  { artist: "Leo Park", hue: 260 },
  { artist: "Mira Sol", hue: 320 },
];

function RouteComponent() {
  return (
    <PreviewPage name="scroll-area">
      <Example title="Vertical">
        <ScrollArea class="h-72 w-48 rounded-md border border-border">
          <div class="p-4">
            <h4 class="mb-4 text-sm leading-none font-medium">Tags</h4>
            <For each={tags}>
              {(tag) => (
                <>
                  <div class="text-sm">{tag}</div>
                  <Separator class="my-2" />
                </>
              )}
            </For>
          </div>
        </ScrollArea>
      </Example>

      <Example title="Horizontal">
        <ScrollArea orientation="horizontal" class="w-96 rounded-md border border-border">
          <div class="flex w-max gap-4 p-4">
            <For each={works}>
              {(work) => (
                <figure class="shrink-0">
                  <div
                    class="h-40 w-32 rounded-md"
                    style={{
                      background: `linear-gradient(135deg, oklch(80% 0.1 ${work.hue}), oklch(55% 0.15 ${work.hue + 40}))`,
                    }}
                  />
                  <figcaption class="pt-2 text-xs text-muted-foreground">
                    Photo by{" "}
                    <span class="font-medium text-foreground">{work.artist}</span>
                  </figcaption>
                </figure>
              )}
            </For>
          </div>
        </ScrollArea>
      </Example>
    </PreviewPage>
  );
}
