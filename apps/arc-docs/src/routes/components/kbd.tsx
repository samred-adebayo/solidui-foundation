import { createFileRoute } from "@tanstack/solid-router";
import CommandIcon from "lucide-solid/icons/command";

import { Kbd, KbdGroup } from "@/components/ui/kbd";
import { Example, PreviewPage } from "@/docs/preview";

export const Route = createFileRoute("/components/kbd")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <PreviewPage name="kbd">
      <Example class="flex flex-wrap items-center gap-3" title="Single keys">
        <Kbd>K</Kbd>
        <Kbd>Enter</Kbd>
        <Kbd>Esc</Kbd>
        <Kbd>Tab</Kbd>
        <Kbd>Space</Kbd>
      </Example>

      <Example class="flex flex-wrap items-center gap-3" title="With icon">
        <Kbd>
          <CommandIcon />
        </Kbd>
        <Kbd>⇧</Kbd>
        <Kbd>⌥</Kbd>
      </Example>

      <Example class="flex flex-wrap items-center gap-3" title="Key combinations">
        <KbdGroup>
          <Kbd>
            <CommandIcon />
          </Kbd>
          <Kbd>K</Kbd>
        </KbdGroup>
        <KbdGroup>
          <Kbd>⇧</Kbd>
          <Kbd>⌘</Kbd>
          <Kbd>P</Kbd>
        </KbdGroup>
        <KbdGroup>
          <Kbd>Ctrl</Kbd>
          <Kbd>C</Kbd>
        </KbdGroup>
      </Example>
    </PreviewPage>
  );
}
