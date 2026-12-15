import { createFileRoute } from "@tanstack/solid-router";

import {
  Clipboard,
  ClipboardControl,
  ClipboardIndicator,
  ClipboardInput,
  ClipboardLabel,
  ClipboardTrigger,
} from "@/components/ui/clipboard";
import { Example, PreviewPage } from "@/docs/preview";

export const Route = createFileRoute("/components/clipboard")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <PreviewPage name="clipboard">
      <Example title="Input + button" class="w-full max-w-sm">
        <Clipboard value="https://solid-foundation.dev/r/button.json">
          <ClipboardLabel>Registry URL</ClipboardLabel>
          <ClipboardControl>
            <ClipboardInput />
            <ClipboardTrigger />
          </ClipboardControl>
        </Clipboard>
      </Example>

      <Example title="Button only">
        <Clipboard value="npx shadcn@latest add button" class="w-auto">
          <ClipboardTrigger />
        </Clipboard>
      </Example>

      <Example title="Custom trigger" description="Use the indicator to swap the label.">
        <Clipboard value="sk_live_51H8xQ2" class="w-auto">
          <ClipboardTrigger>
            <ClipboardIndicator copied="Copied!">Copy API key</ClipboardIndicator>
          </ClipboardTrigger>
        </Clipboard>
      </Example>
    </PreviewPage>
  );
}
