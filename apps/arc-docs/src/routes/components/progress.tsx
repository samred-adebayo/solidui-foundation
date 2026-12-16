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
import { Example, PreviewPage } from "@/docs/preview";

export const Route = createFileRoute("/components/progress")({
  component: RouteComponent,
});

function RouteComponent() {
  const [value, setValue] = createSignal(40);

  return (
    <PreviewPage name="progress">
      <Example fill title="Basic">
        <Progress defaultValue={33} class="max-w-sm">
          <ProgressTrack>
            <ProgressRange />
          </ProgressTrack>
        </Progress>
      </Example>

      <Example fill title="With label and value">
        <Progress defaultValue={56} class="max-w-sm">
          <ProgressLabel>Upload progress</ProgressLabel>
          <ProgressValueText />
          <ProgressTrack>
            <ProgressRange />
          </ProgressTrack>
        </Progress>
      </Example>

      <Example fill title="Min and max">
        <Progress defaultValue={25} min={0} max={50} class="max-w-sm">
          <ProgressLabel>Min (0), Max (50)</ProgressLabel>
          <ProgressValueText />
          <ProgressTrack>
            <ProgressRange />
          </ProgressTrack>
        </Progress>
      </Example>

      <Example fill title="Controlled">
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
      </Example>

      <Example fill title="Indeterminate">
        <Progress defaultValue={null} class="max-w-sm">
          <ProgressLabel>Working…</ProgressLabel>
          <ProgressValueText />
          <ProgressTrack>
            <ProgressRange />
          </ProgressTrack>
        </Progress>
      </Example>
    </PreviewPage>
  );
}
