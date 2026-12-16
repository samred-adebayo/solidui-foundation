import { createFileRoute } from "@tanstack/solid-router";
import { For } from "solid-js";

import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Example, PreviewPage } from "@/docs/preview";

export const Route = createFileRoute("/components/drawer")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <PreviewPage name="drawer">
      <Example
        title="Basic"
        description="Bottom drawer. Drag the handle down or swipe to dismiss."
      >
        <Drawer>
          <DrawerTrigger
            asChild={(p) => (
              <Button variant="outline" {...p()}>
                Open drawer
              </Button>
            )}
          />
          <DrawerContent>
            <div class="mx-auto w-full max-w-sm">
              <DrawerHeader>
                <DrawerTitle>Move goal</DrawerTitle>
                <DrawerDescription>Set your daily activity goal.</DrawerDescription>
              </DrawerHeader>
              <p class="px-4 text-center text-5xl font-semibold tabular-nums">350</p>
              <p class="px-4 text-center text-xs text-muted-foreground uppercase">
                calories / day
              </p>
              <DrawerFooter>
                <Button>Submit</Button>
                <DrawerClose>Cancel</DrawerClose>
              </DrawerFooter>
            </div>
          </DrawerContent>
        </Drawer>
      </Example>

      <Example
        title="Directions"
        description="swipeDirection picks the edge. Side drawers drag from anywhere."
      >
        <For each={["down", "up", "start", "end"] as const}>
          {(direction) => (
            <Drawer swipeDirection={direction}>
              <DrawerTrigger
                asChild={(p) => (
                  <Button variant="outline" {...p()}>
                    {direction}
                  </Button>
                )}
              />
              <DrawerContent showCloseButton>
                <DrawerHeader>
                  <DrawerTitle>From {direction}</DrawerTitle>
                  <DrawerDescription>Swipe toward the edge to close.</DrawerDescription>
                </DrawerHeader>
                <div class="flex-1 overflow-auto px-4 text-sm text-muted-foreground">
                  Drawer body.
                </div>
                <DrawerFooter>
                  <DrawerClose />
                </DrawerFooter>
              </DrawerContent>
            </Drawer>
          )}
        </For>
      </Example>

      <Example
        title="Snap points"
        description="Rests at 25%, 50% or full height; drag between them."
      >
        <Drawer snapPoints={[0.25, 0.5, 1]} defaultSnapPoint={0.5}>
          <DrawerTrigger
            asChild={(p) => (
              <Button variant="outline" {...p()}>
                Open with snap points
              </Button>
            )}
          />
          <DrawerContent class="h-[85vh]">
            <DrawerHeader>
              <DrawerTitle>Snap points</DrawerTitle>
              <DrawerDescription>Drag the handle to resize.</DrawerDescription>
            </DrawerHeader>
            <div class="flex-1 overflow-auto px-4 pb-4">
              <For each={Array.from({ length: 30 }, (_, i) => i + 1)}>
                {(n) => <div class="border-b border-border py-2 text-sm">Item {n}</div>}
              </For>
            </div>
          </DrawerContent>
        </Drawer>
      </Example>
    </PreviewPage>
  );
}
