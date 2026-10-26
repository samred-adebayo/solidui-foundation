/**
 * Storefront 01 — a minimal white landing page for a made-up AI store
 * builder: two-tone headlines, a prompt box above a store that builds itself
 * between coral and mint panels, a pastel bento of working features, and the
 * shared pull quote, pricing and FAQ before a split-panel close.
 *
 * The coral brand comes from storefront-01.css, so the reused blocks pick it
 * up too.
 */
import { Cta04 } from "@/components/blocks/cta-04";
import { Faq01 } from "@/components/blocks/faq-01";
import { Features07 } from "@/components/blocks/features-07";
import { Footer01 } from "@/components/blocks/footer-01";
import { Hero12 } from "@/components/blocks/hero-12";
import { Navbar06, StorefrontMark } from "@/components/blocks/navbar-06";
import { Pricing01 } from "@/components/blocks/pricing-01";
import { Testimonials02 } from "@/components/blocks/testimonials-02";

import "./storefront-01.css";

export function Storefront01() {
  return (
    <div class="page-storefront min-h-screen bg-background">
      <Navbar06 />
      <main>
        <Hero12 />
        <div id="features" class="scroll-mt-16">
          <Features07 />
        </div>
        <div id="customers" class="scroll-mt-16">
          <Testimonials02 />
        </div>
        <div id="pricing" class="scroll-mt-16">
          <Pricing01 />
        </div>
        <div id="faq" class="scroll-mt-16">
          <Faq01 />
        </div>
        <div id="start" class="scroll-mt-16">
          <Cta04 />
        </div>
      </main>
      <Footer01
        name="Storefront AI"
        logo={<StorefrontMark class="size-6 text-brand" />}
        tagline="Describe your store. We'll build the rest."
      />
    </div>
  );
}
