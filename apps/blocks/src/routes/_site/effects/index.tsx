import { EFFECTS } from "@solidui/effects/catalog";
import { GuideRails } from "@solidui/effects/guide-rails";
import { createFileRoute } from "@tanstack/solid-router";
import { For } from "solid-js";

import { EffectCard } from "~/components/effect-card";
import { CardGrid, PageHeader } from "~/components/site";
import { SITE_NAME } from "~/lib/site";

const description = `${EFFECTS.length} effects the blocks are built with: backgrounds, frames, moving text and guides. Each one is a single component you can use anywhere, and each tile below is the effect running.`;

export const Route = createFileRoute("/_site/effects/")({
  head: () => ({
    meta: [
      { title: `Effects — ${SITE_NAME}` },
      { name: "description", content: description },
    ],
  }),
  component: EffectsIndex,
});

function EffectsIndex() {
  return (
    <main>
      <GuideRails top={false}>
        <PageHeader title="Effects" lede={description} />
        <CardGrid class="grid-cols-2 lg:grid-cols-4">
          <For each={EFFECTS}>{(effect) => <EffectCard effect={effect} />}</For>
        </CardGrid>
      </GuideRails>
    </main>
  );
}
