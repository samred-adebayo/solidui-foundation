/**
 * "Every part is yours": pick a component, and the panel lists the parts it is
 * built from, read from the rendered component's own `data-slot` attributes.
 * Pointing at a part outlines it on the live component.
 */
import CheckIcon from "lucide-solid/icons/check";
import {
  createEffect,
  createSignal,
  For,
  type JSX,
  Match,
  on,
  onCleanup,
  Switch as SwitchFlow,
} from "solid-js";

import { PatternBackground } from "@/components/effects/pattern-background";
import {
  CheckboxControl,
  CheckboxHiddenInput,
  CheckboxIndicator,
  CheckboxLabel,
  CheckboxRoot,
} from "@/components/ui/checkbox";
import {
  NumberInput,
  NumberInputControl,
  NumberInputDecrementTrigger,
  NumberInputIncrementTrigger,
  NumberInputInput,
  NumberInputLabel,
} from "@/components/ui/number-input";
import { SegmentGroup, SegmentGroupItem } from "@/components/ui/segment-group";
import {
  Slider,
  SliderControl,
  SliderLabel,
  SliderThumb,
  SliderValueText,
} from "@/components/ui/slider";
import {
  SwitchControl,
  SwitchHiddenInput,
  SwitchLabel,
  SwitchRoot,
  SwitchThumb,
} from "@/components/ui/switch";
import { CodeBlock } from "@/docs/code";
import { cn } from "@/lib/utils";

import { SectionHeading } from "./section";

type DemoId = "checkbox" | "switch" | "slider" | "number-input";

const demos: { id: DemoId; label: string; code: string }[] = [
  {
    id: "checkbox",
    label: "Checkbox",
    code: `<CheckboxRoot>
  <CheckboxControl>
    <CheckboxIndicator>
      <CheckIcon />
    </CheckboxIndicator>
  </CheckboxControl>
  <CheckboxLabel>Weekly summary</CheckboxLabel>
  <CheckboxHiddenInput />
</CheckboxRoot>`,
  },
  {
    id: "switch",
    label: "Switch",
    code: `<SwitchRoot>
  <SwitchControl>
    <SwitchThumb />
  </SwitchControl>
  <SwitchLabel>Maintenance mode</SwitchLabel>
  <SwitchHiddenInput />
</SwitchRoot>`,
  },
  {
    id: "slider",
    label: "Slider",
    code: `<Slider defaultValue={[60]}>
  <SliderLabel>Volume</SliderLabel>
  <SliderValueText />
  <SliderControl>
    <SliderThumb index={0} />
  </SliderControl>
</Slider>`,
  },
  {
    id: "number-input",
    label: "Number input",
    code: `<NumberInput defaultValue="2" min={1}>
  <NumberInputLabel>Seats</NumberInputLabel>
  <NumberInputControl>
    <NumberInputDecrementTrigger />
    <NumberInputInput />
    <NumberInputIncrementTrigger />
  </NumberInputControl>
</NumberInput>`,
  },
];

function DemoStage(props: { id: DemoId }): JSX.Element {
  return (
    <SwitchFlow>
      <Match when={props.id === "checkbox"}>
        <CheckboxRoot defaultChecked>
          <CheckboxControl>
            <CheckboxIndicator>
              <CheckIcon />
            </CheckboxIndicator>
          </CheckboxControl>
          <CheckboxLabel>Weekly summary</CheckboxLabel>
          <CheckboxHiddenInput />
        </CheckboxRoot>
      </Match>
      <Match when={props.id === "switch"}>
        <SwitchRoot defaultChecked>
          <SwitchControl>
            <SwitchThumb />
          </SwitchControl>
          <SwitchLabel>Maintenance mode</SwitchLabel>
          <SwitchHiddenInput />
        </SwitchRoot>
      </Match>
      <Match when={props.id === "slider"}>
        <Slider defaultValue={[60]} class="w-64">
          <div class="flex justify-between">
            <SliderLabel>Volume</SliderLabel>
            <SliderValueText />
          </div>
          <SliderControl>
            <SliderThumb index={0} />
          </SliderControl>
        </Slider>
      </Match>
      <Match when={props.id === "number-input"}>
        <NumberInput defaultValue="2" min={1} class="w-48">
          <NumberInputLabel>Seats</NumberInputLabel>
          <NumberInputControl>
            <NumberInputDecrementTrigger class="border-r border-border" />
            <NumberInputInput class="text-center" />
            <NumberInputIncrementTrigger class="border-l border-border" />
          </NumberInputControl>
        </NumberInput>
      </Match>
    </SwitchFlow>
  );
}

interface SlotNode {
  slot: string;
  depth: number;
  el: HTMLElement;
}

/** Reads the rendered component's data-slot tree straight from the DOM. */
function scanSlots(root: HTMLElement): SlotNode[] {
  const nodes: SlotNode[] = [];
  for (const el of root.querySelectorAll<HTMLElement>("[data-slot]")) {
    let depth = 0;
    for (let p = el.parentElement; p && p !== root; p = p.parentElement) {
      if (p.hasAttribute("data-slot")) depth++;
    }
    nodes.push({ slot: el.dataset.slot!, depth, el });
  }
  return nodes;
}

export function PartsExplorer() {
  const [demo, setDemo] = createSignal<DemoId>("checkbox");
  const [slots, setSlots] = createSignal<SlotNode[]>([]);
  const [active, setActive] = createSignal<HTMLElement | null>(null);
  let stage!: HTMLDivElement;

  createEffect(
    on(demo, () => {
      setActive(null);
      // Wait a frame so the newly selected component has rendered.
      const raf = requestAnimationFrame(() => setSlots(scanSlots(stage)));
      onCleanup(() => cancelAnimationFrame(raf));
    }),
  );

  createEffect(() => {
    const el = active();
    if (!el) return;
    el.setAttribute("data-anatomy-active", "");
    onCleanup(() => el.removeAttribute("data-anatomy-active"));
  });

  const current = () => demos.find((d) => d.id === demo())!;

  return (
    <>
      <SectionHeading
        title="Every part is yours"
        lede="Each component ships assembled, and every Ark part inside it is exported and styled on its own. Point at a part to find it, then rearrange, restyle or replace it."
      >
        <SegmentGroup
          value={demo()}
          onValueChange={(e) => e.value && setDemo(e.value as DemoId)}
          aria-label="Component"
        >
          <For each={demos}>
            {(d) => <SegmentGroupItem value={d.id}>{d.label}</SegmentGroupItem>}
          </For>
        </SegmentGroup>
      </SectionHeading>

      <div class="grid border-t border-dashed border-border *:min-w-0 lg:grid-cols-[1fr_15rem_1.3fr]">
        <div class="relative">
          <PatternBackground size={14} fade="none" class="text-foreground/10" />
          <div
            ref={stage}
            class={cn(
              "relative grid min-h-48 place-items-center p-8 lg:min-h-72 lg:p-10",
              "[&_[data-slot]]:outline-1 [&_[data-slot]]:outline-offset-2 [&_[data-slot]]:outline-transparent [&_[data-slot]]:outline-dashed",
              "hover:[&_[data-slot]]:outline-foreground/25",
              "[&_[data-anatomy-active]]:outline-2! [&_[data-anatomy-active]]:outline-brand! [&_[data-anatomy-active]]:outline-solid!",
            )}
          >
            <DemoStage id={demo()} />
          </div>
        </div>

        {/* oxlint-disable-next-line jsx-a11y/no-noninteractive-element-interactions -- clears the pointer highlight; the buttons inside do the same on blur */}
        <ul
          class="border-t border-dashed border-border p-4 font-mono text-xs lg:border-t-0 lg:border-l"
          aria-label="Parts"
          onMouseLeave={() => setActive(null)}
        >
          <For each={slots()}>
            {(node) => (
              <li>
                <button
                  type="button"
                  class={cn(
                    "w-full rounded-md py-1.5 pr-2 text-left text-muted-foreground transition-colors outline-none",
                    "hover:bg-muted hover:text-foreground focus-visible:bg-muted focus-visible:text-foreground",
                    active() === node.el && "bg-brand/10 text-brand",
                  )}
                  style={{ "padding-left": `${0.5 + node.depth * 0.875}rem` }}
                  onMouseEnter={() => setActive(node.el)}
                  onFocus={() => setActive(node.el)}
                  onBlur={() => setActive(null)}
                >
                  {node.slot}
                </button>
              </li>
            )}
          </For>
        </ul>

        {/* The code follows the tab, so it is highlighted in the browser. */}
        <CodeBlock
          flush
          live
          code={current().code}
          class="border-t border-dashed border-border lg:border-t-0 lg:border-l"
        />
      </div>
    </>
  );
}
