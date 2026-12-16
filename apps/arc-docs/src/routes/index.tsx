import { createFileRoute } from "@tanstack/solid-router";

import { GuideRails } from "@/components/effects/guide-rails";
import { SiteFooter, SiteHeader } from "@/docs/site";
import { ComponentIndex } from "@/landing/component-index";
import { Hero } from "@/landing/hero";
import { PartsExplorer } from "@/landing/parts-explorer";
import { Compared, FamilyCounts, HowItWorks, Sisters } from "@/landing/sections";
import { Theming } from "@/landing/theming";

export const Route = createFileRoute("/")({
  component: LandingPage,
});

/**
 * The page hangs on guide rails: two dashed lines at the edges of the content
 * column, which the header and footer continue, and a dashed divider where
 * each section starts. Sections lay their cells out against those lines.
 */
function LandingPage() {
  return (
    // The rails' corner marks hang a few pixels outside the column, which on a
    // phone is outside the window; clipping keeps the page from scrolling sideways.
    <div class="min-h-screen overflow-x-clip">
      <SiteHeader contained />
      <main>
        <GuideRails top={false}>
          <Hero />
        </GuideRails>
        <GuideRails>
          <FamilyCounts />
        </GuideRails>
        <GuideRails>
          <PartsExplorer />
        </GuideRails>
        <GuideRails>
          <ComponentIndex />
        </GuideRails>
        <GuideRails>
          <Theming />
        </GuideRails>
        <GuideRails>
          <HowItWorks />
        </GuideRails>
        <GuideRails>
          <Compared />
        </GuideRails>
        <GuideRails>
          <Sisters />
        </GuideRails>
      </main>
      <SiteFooter contained />
    </div>
  );
}
