import { createFileRoute } from "@tanstack/solid-router";
import { createSignal } from "solid-js";

import {
  Progress,
  ProgressLabel,
  ProgressRange,
  ProgressTrack,
  ProgressValueText,
} from "@/components/ui/progress";
import { Slider, SliderControl, SliderThumb } from "@/components/ui/slider";
import { PreviewPage } from "@/docs/preview";

export const Route = createFileRoute("/previews/progress")({
  component: RouteComponent,
});

function Section(props: { title: string; children: any }) {
  return (
    <div class="flex flex-col gap-3">
      <p class="text-xs font-medium tracking-wide text-muted-foreground uppercase">
        {props.title}
      </p>
      {props.children}
    </div>
  );
}

function RouteComponent() {
  const [value, setValue] = createSignal(40);

  return (
    <PreviewPage name="progress">
      <Section title="Basic">
        <Progress defaultValue={33} class="max-w-sm">
          <ProgressTrack>
            <ProgressRange />
          </ProgressTrack>
        </Progress>
      </Section>

      <Section title="With label and value">
        <Progress defaultValue={56} class="max-w-sm">
          <ProgressLabel>Upload progress</ProgressLabel>
          <ProgressValueText />
          <ProgressTrack>
            <ProgressRange />
          </ProgressTrack>
        </Progress>
      </Section>

      <Section title="Min and max">
        <Progress defaultValue={25} min={0} max={50} class="max-w-sm">
          <ProgressLabel>Min (0), Max (50)</ProgressLabel>
          <ProgressValueText />
          <ProgressTrack>
            <ProgressRange />
          </ProgressTrack>
        </Progress>
      </Section>

      <Section title="Controlled">
        <div class="flex max-w-sm flex-col gap-4">
          <Progress value={value()}>
            <ProgressLabel>Completion</ProgressLabel>
            <ProgressValueText />
            <ProgressTrack>
              <ProgressRange />
            </ProgressTrack>
          </Progress>
          <Slider
            value={[value()]}
            onValueChange={(details) => setValue(details.value[0] ?? 0)}
          >
            <SliderControl>
              <SliderThumb index={0} />
            </SliderControl>
          </Slider>
        </div>
      </Section>

      <Section title="Indeterminate">
        <Progress defaultValue={null} class="max-w-sm">
          <ProgressLabel>Working…</ProgressLabel>
          <ProgressValueText />
          <ProgressTrack>
            <ProgressRange />
          </ProgressTrack>
        </Progress>
      </Section>
    </PreviewPage>
  );
}
