import { GuideRails } from "@solidui/effects/guide-rails";
import { createFileRoute } from "@tanstack/solid-router";

import { Hero } from "~/landing/hero";
import { Compose, Credit, Install, Looks } from "~/landing/sections";
import { headFor } from "~/lib/head";

export const Route = createFileRoute("/")({
  head: () => headFor("/"),
  component: Home,
});

/**
 * The landing page. Its claim is that the charts look good, so the first thing
 * on it is every chart, live. The page itself stays on the family's white
 * ground; the charts are where the colour is.
 */
function Home() {
  return (
    <main>
      <GuideRails top={false}>
        <Hero />
      </GuideRails>
      <GuideRails>
        <Looks />
      </GuideRails>
      <GuideRails>
        <Compose />
      </GuideRails>
      <GuideRails>
        <Install />
      </GuideRails>
      <GuideRails>
        <Credit />
      </GuideRails>
    </main>
  );
}
