import { createFileRoute } from "@tanstack/solid-router";

import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { Example, PreviewPage } from "@/docs/preview";

export const Route = createFileRoute("/components/accordion")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <PreviewPage name="accordion">
      <Example fill title="Single open (default)">
        <Accordion class="rounded-lg border border-border px-4">
          <AccordionItem value="q1">
            <AccordionTrigger>What does a monitor do?</AccordionTrigger>
            <AccordionContent>
              A monitor watches one URL. It checks it on a schedule and alerts you when it
              goes down.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="q2">
            <AccordionTrigger>How often does it check?</AccordionTrigger>
            <AccordionContent>
              Every 30s, 1m, or 5m — your choice per monitor.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="q3">
            <AccordionTrigger>What counts as "down"?</AccordionTrigger>
            <AccordionContent>
              A non-2xx status code or a timeout after the configured threshold.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </Example>

      <Example fill title="Multiple open">
        <Accordion multiple class="rounded-lg border border-border px-4">
          <AccordionItem value="a1">
            <AccordionTrigger>Section one</AccordionTrigger>
            <AccordionContent>
              Both sections can be open at the same time.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="a2">
            <AccordionTrigger>Section two</AccordionTrigger>
            <AccordionContent>Opening one does not close the other.</AccordionContent>
          </AccordionItem>
        </Accordion>
      </Example>
    </PreviewPage>
  );
}
