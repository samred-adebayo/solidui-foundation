import { EFFECTS, type EffectMeta } from "@solidui/effects/catalog";
import { GuideRails } from "@solidui/effects/guide-rails";
import { CodeBlock } from "@solidui/site/code";
import { InlineCode } from "@solidui/site/inline-code";
import { InstallCommand } from "@solidui/site/install-command";
import { Button } from "@solidui/ui/button";
import { SegmentGroup, SegmentGroupItem } from "@solidui/ui/segment-group";
import {
  Slider,
  SliderControl,
  SliderLabel,
  SliderThumb,
  SliderValueText,
} from "@solidui/ui/slider";
import { Switch, SwitchLabel } from "@solidui/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@solidui/ui/table";
import { createFileRoute, notFound } from "@tanstack/solid-router";
import { For, Match, Show, Switch as Cases, createSignal } from "solid-js";

import {
  CardGrid,
  ItemCard,
  PageHeader,
  PrevNext,
  SectionTitle,
} from "~/components/site";
import { SourceFiles } from "~/components/source-files";
import { DEMOS } from "~/effects/demos";
import { NOTES } from "~/effects/notes";
import { type PropDoc, type Value, type Values, startingValues } from "~/effects/shared";
import { blocksUsingEffect, findEffect, neighbours } from "~/lib/blocks";
import { REGISTRY_URL, SITE_NAME } from "~/lib/site";

export const Route = createFileRoute("/_site/effects/$name")({
  loader: ({ params }) => {
    const effect = findEffect(params.name);
    if (!effect) throw notFound();
    return effect;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.title ?? "Effect"} — ${SITE_NAME}` },
      { name: "description", content: loaderData?.description ?? "" },
    ],
  }),
  component: EffectPage,
});

function EffectPage() {
  const effect = Route.useLoaderData();
  // Keyed, so going from one effect to the next starts with fresh controls.
  return (
    <Show when={effect()} keyed>
      {(current) => <EffectDetail effect={current} />}
    </Show>
  );
}

/** How many blocks to show under "Used in". */
const USED_IN_LIMIT = 6;

function EffectDetail(props: { effect: EffectMeta }) {
  // The route remounts this per effect, so the effect never changes under it.
  // oxlint-disable-next-line solid/reactivity -- see above
  const { name, title } = props.effect;
  const demo = DEMOS[name];
  const notes = NOTES[name];
  const controlled = demo?.props.filter((prop) => prop.control) ?? [];

  const [values, setValues] = createSignal<Values>(startingValues(demo?.props ?? []));
  const set = (prop: string, value: Value) =>
    setValues((current) => ({ ...current, [prop]: value }));
  const [sourceShown, setSourceShown] = createSignal(false);

  const usedIn = blocksUsingEffect(name);
  const around = neighbours(EFFECTS, name);

  const usage = () =>
    demo
      ? `import { ${demo.imports.join(", ")} } from "@/components/effects/${name}";\n\n${demo.code(values())}`
      : "";

  return (
    <main>
      <GuideRails top={false}>
        <PageHeader index="effects" title={title} lede={props.effect.description}>
          <InstallCommand url={`${REGISTRY_URL}/${name}.json`} />
        </PageHeader>
      </GuideRails>

      <Show when={demo}>
        {(entry) => (
          <GuideRails>
            <div
              class={
                controlled.length > 0
                  ? "grid *:min-w-0 lg:grid-cols-[minmax(0,1fr)_19rem]"
                  : undefined
              }
            >
              <div class="relative h-[22rem] overflow-hidden sm:h-[28rem]">
                {entry().demo(values, "stage")}
              </div>
              <Show when={controlled.length > 0}>
                <form
                  class="flex flex-col gap-6 border-t border-dashed border-border px-4 py-6 sm:px-6 lg:border-t-0 lg:border-l"
                  onSubmit={(e) => e.preventDefault()}
                >
                  <div class="flex items-center justify-between">
                    <h2 class="font-medium">Props</h2>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setValues(startingValues(entry().props))}
                    >
                      Reset
                    </Button>
                  </div>
                  <For each={controlled}>
                    {(prop) => (
                      <PropControl
                        prop={prop}
                        value={values()[prop.name]}
                        onChange={(value) => set(prop.name, value)}
                      />
                    )}
                  </For>
                </form>
              </Show>
            </div>
            <CodeBlock
              flush
              live
              code={usage()}
              class="border-t border-dashed border-border"
            />
          </GuideRails>
        )}
      </Show>

      <Show when={notes}>
        {(entry) => (
          <GuideRails>
            <SectionTitle
              title="When to use it"
              lede={<InlineCode text={entry().use} />}
            />
            <dl class="grid border-t border-dashed border-border sm:grid-cols-2 lg:grid-cols-4">
              <For each={entry().facts}>
                {(fact) => (
                  <div class="border-b border-dashed border-border px-4 py-5 last:border-b-0 sm:border-r sm:px-6 lg:border-b-0 lg:last:border-r-0">
                    <dt class="font-medium">{fact.label}</dt>
                    <dd class="mt-1 text-sm text-pretty text-muted-foreground">
                      <InlineCode text={fact.text} />
                    </dd>
                  </div>
                )}
              </For>
            </dl>
          </GuideRails>
        )}
      </Show>

      <Show when={demo && demo.props.length > 0}>
        <GuideRails>
          <SectionTitle
            title="Props"
            lede="Its own props. Anything else you pass goes to the element it renders."
          />
          <div class="overflow-x-auto border-t border-dashed border-border px-4 py-2 sm:px-6">
            <Table class="min-w-[36rem]">
              <TableHeader>
                <TableRow>
                  <TableHead>Prop</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Default</TableHead>
                  <TableHead>What it does</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <For each={demo?.props}>
                  {(prop) => (
                    <TableRow>
                      <TableCell class="font-mono text-xs font-medium">
                        {prop.name}
                      </TableCell>
                      <TableCell class="font-mono text-xs text-muted-foreground">
                        {prop.type}
                      </TableCell>
                      <TableCell class="font-mono text-xs text-muted-foreground">
                        {prop.default ?? "required"}
                      </TableCell>
                      <TableCell class="text-sm text-pretty whitespace-normal">
                        <InlineCode text={prop.description} />
                      </TableCell>
                    </TableRow>
                  )}
                </For>
              </TableBody>
            </Table>
          </div>
        </GuideRails>
      </Show>

      <Show when={usedIn.length > 0}>
        <GuideRails>
          <SectionTitle
            title="Used in"
            lede={
              usedIn.length > USED_IN_LIMIT
                ? `${usedIn.length} blocks use it. Here are the first ${USED_IN_LIMIT}.`
                : usedIn.length === 1
                  ? "One block uses it."
                  : `${usedIn.length} blocks use it.`
            }
          />
          <CardGrid class="sm:grid-cols-2 lg:grid-cols-3">
            <For each={usedIn.slice(0, USED_IN_LIMIT)}>
              {(block) => (
                <ItemCard kind="blocks" name={block.name} title={block.title} />
              )}
            </For>
          </CardGrid>
        </GuideRails>
      </Show>

      <GuideRails>
        <SectionTitle
          title="Source"
          lede="The files the install command copies into components/effects/."
        />
        <div class="border-t border-dashed border-border">
          <Show
            when={sourceShown()}
            fallback={
              <div class="px-4 py-6 sm:px-6">
                <Button variant="outline" onClick={() => setSourceShown(true)}>
                  Show the source
                </Button>
              </div>
            }
          >
            <SourceFiles kind="effects" name={name} />
          </Show>
        </div>
      </GuideRails>

      <GuideRails>
        <PrevNext to="/effects/$name" previous={around.previous} next={around.next} />
      </GuideRails>
    </main>
  );
}

/** One prop's control: a segment group, a slider or a switch, by its kind. */
function PropControl(props: {
  prop: PropDoc;
  value: Value | undefined;
  onChange: (value: Value) => void;
}) {
  const control = () => props.prop.control;
  return (
    <Cases>
      <Match when={control()?.kind === "select" && control()}>
        {(select) => (
          <div class="flex flex-col gap-2">
            <span class="font-mono text-sm">{props.prop.name}</span>
            <SegmentGroup
              aria-label={props.prop.name}
              value={String(props.value)}
              onValueChange={(e) => e.value && props.onChange(e.value)}
            >
              <For each={(select() as { options: string[] }).options}>
                {(option) => <SegmentGroupItem value={option}>{option}</SegmentGroupItem>}
              </For>
            </SegmentGroup>
          </div>
        )}
      </Match>
      <Match when={control()?.kind === "range" && control()}>
        {(range) => {
          const spec = () =>
            range() as { min: number; max: number; step: number; unit?: string };
          return (
            <Slider
              min={spec().min}
              max={spec().max}
              step={spec().step}
              value={[Number(props.value)]}
              onValueChange={(e) => props.onChange(e.value[0] ?? spec().min)}
            >
              <div class="flex items-baseline justify-between">
                <SliderLabel class="font-mono font-normal">{props.prop.name}</SliderLabel>
                <span class="text-sm text-muted-foreground tabular-nums">
                  <SliderValueText />
                  {spec().unit}
                </span>
              </div>
              <SliderControl>
                <SliderThumb index={0} />
              </SliderControl>
            </Slider>
          );
        }}
      </Match>
      <Match when={control()?.kind === "toggle"}>
        <Switch
          checked={props.value === true}
          onCheckedChange={(e) => props.onChange(e.checked)}
        >
          <SwitchLabel class="font-mono font-normal">{props.prop.name}</SwitchLabel>
        </Switch>
      </Match>
    </Cases>
  );
}
