/**
 * SaaS 01 — a complete landing page for a made-up backend product, Relay,
 * assembled from blocks: navbar, hero, features, testimonials, pricing, FAQ,
 * closing CTA and footer.
 *
 * Each section sits in a wrapper with an id, so the navbar's links (#pricing,
 * #customers…) scroll to it, offset by the sticky bar's height. Reorder,
 * remove or swap sections here; the blocks themselves are unchanged copies
 * from the catalog, installed alongside this page.
 */
import type { JSX } from "solid-js";

import { Cta01 } from "@/components/blocks/cta-01";
import { Faq01 } from "@/components/blocks/faq-01";
import { Features02 } from "@/components/blocks/features-02";
import { Footer01 } from "@/components/blocks/footer-01";
import { Hero01 } from "@/components/blocks/hero-01";
import { Navbar01 } from "@/components/blocks/navbar-01";
import { Pricing01 } from "@/components/blocks/pricing-01";
import { Testimonials01 } from "@/components/blocks/testimonials-01";

/** A page section: an anchor target clear of the sticky navbar, with a hairline above. */
function Section(props: { id: string; children: JSX.Element }) {
  return (
    <div id={props.id} class="scroll-mt-16 border-t border-border">
      {props.children}
    </div>
  );
}

export function Saas01() {
  return (
    <div class="min-h-screen bg-background">
      <Navbar01 />
      <main>
        <Hero01 />
        <Section id="features">
          <Features02 />
        </Section>
        <Section id="customers">
          <Testimonials01 />
        </Section>
        <Section id="pricing">
          <Pricing01 />
        </Section>
        <Section id="faq">
          <Faq01 />
        </Section>
        <Cta01 />
      </main>
      <Footer01 />
    </div>
  );
}
