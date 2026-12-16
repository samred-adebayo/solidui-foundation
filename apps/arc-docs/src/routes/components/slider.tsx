import { createFileRoute } from "@tanstack/solid-router";
import { createSignal } from "solid-js";
import { For } from "solid-js";

import {
  Slider,
  SliderControl,
  SliderLabel,
  SliderMarker,
  SliderMarkerGroup,
  SliderThumb,
  SliderValueText,
} from "@/components/ui/slider";
import { Example, PreviewPage } from "@/docs/preview";

export const Route = createFileRoute("/components/slider")({
  component: RouteComponent,
});

function RouteComponent() {
  const [controlled, setControlled] = createSignal([40]);

  return (
    <PreviewPage
      name="slider"
      intro={
        <>A range input where the user selects a value or range by dragging a thumb.</>
      }
    >
      {/* ── Default ───────────────────────────────────────────────────────── */}
      <Example fill title="Default">
        <Slider defaultValue={[40]}>
          <div class="flex justify-between">
            <SliderLabel>Volume</SliderLabel>
            <SliderValueText />
          </div>
          <SliderControl>
            <SliderThumb index={0} />
          </SliderControl>
        </Slider>
      </Example>

      {/* ── Range ─────────────────────────────────────────────────────────── */}
      <Example fill title="Range">
        <Slider defaultValue={[25, 75]}>
          <div class="flex justify-between">
            <SliderLabel>Price range</SliderLabel>
            <SliderValueText />
          </div>
          <SliderControl>
            <SliderThumb index={0} />
            <SliderThumb index={1} />
          </SliderControl>
        </Slider>
      </Example>

      {/* ── With markers ──────────────────────────────────────────────────── */}
      <Example fill title="With markers">
        <Slider defaultValue={[50]}>
          <div class="flex justify-between">
            <SliderLabel>Quality</SliderLabel>
            <SliderValueText />
          </div>
          <SliderControl>
            <SliderThumb index={0} />
          </SliderControl>
          <SliderMarkerGroup>
            <For each={[0, 25, 50, 75, 100]}>
              {(value) => <SliderMarker value={value}>{value}</SliderMarker>}
            </For>
          </SliderMarkerGroup>
        </Slider>
      </Example>

      {/* ── Controlled ────────────────────────────────────────────────────── */}
      <Example fill title="Controlled">
        <Slider
          value={controlled()}
          onValueChange={(details) => setControlled(details.value)}
        >
          <div class="flex justify-between">
            <SliderLabel>Brightness</SliderLabel>
            <SliderValueText />
          </div>
          <SliderControl>
            <SliderThumb index={0} />
          </SliderControl>
        </Slider>
        <p class="mt-2 text-xs text-muted-foreground">
          Signal value: <span class="font-mono text-foreground">{controlled()[0]}</span>
        </p>
      </Example>

      {/* ── Center origin ─────────────────────────────────────────────────── */}
      <Example fill title="Center origin">
        <Slider origin="center" defaultValue={[0]} min={-50} max={50}>
          <div class="flex justify-between">
            <SliderLabel>Offset</SliderLabel>
            <SliderValueText />
          </div>
          <SliderControl>
            <SliderThumb index={0} />
          </SliderControl>
        </Slider>
      </Example>

      {/* ── Vertical ──────────────────────────────────────────────────────── */}
      <Example fill title="Vertical">
        <div class="flex h-40 gap-8">
          <Slider orientation="vertical" defaultValue={[60]}>
            <SliderLabel>L</SliderLabel>
            <SliderControl>
              <SliderThumb index={0} />
            </SliderControl>
          </Slider>

          <Slider orientation="vertical" defaultValue={[30, 70]}>
            <SliderLabel>R</SliderLabel>
            <SliderControl>
              <SliderThumb index={0} />
              <SliderThumb index={1} />
            </SliderControl>
          </Slider>
        </div>
      </Example>

      {/* ── Disabled ──────────────────────────────────────────────────────── */}
      <Example fill title="Disabled">
        <Slider defaultValue={[60]} disabled>
          <div class="flex justify-between">
            <SliderLabel>Locked</SliderLabel>
            <SliderValueText />
          </div>
          <SliderControl>
            <SliderThumb index={0} />
          </SliderControl>
        </Slider>
      </Example>
    </PreviewPage>
  );
}
