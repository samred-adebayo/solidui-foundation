import { GuideRails } from "@solidui/effects/guide-rails";
import { createFileRoute } from "@tanstack/solid-router";

import { Hero } from "~/landing/hero";
import {
  BlockCategories,
  Counts,
  EffectsStrip,
  LiveAndInstall,
  Sisters,
} from "~/landing/sections";

export const Route = createFileRoute("/_site/")({
  component: Home,
});

function Home() {
  return (
    <main>
      <GuideRails top={false}>
        <Hero />
      </GuideRails>
      <GuideRails>
        <Counts />
      </GuideRails>
      <GuideRails>
        <BlockCategories />
      </GuideRails>
      <GuideRails>
        <LiveAndInstall />
      </GuideRails>
      <GuideRails>
        <EffectsStrip />
      </GuideRails>
      <GuideRails>
        <Sisters />
      </GuideRails>
    </main>
  );
}
