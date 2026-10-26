import { Cta01 } from "@/components/blocks/cta-01";
import { Faq01 } from "@/components/blocks/faq-01";
import { Features04 } from "@/components/blocks/features-04";
import { Footer01 } from "@/components/blocks/footer-01";
import { Hero08 } from "@/components/blocks/hero-08";
import { Logos02 } from "@/components/blocks/logos-02";
import { KeystoneMark, Navbar02 } from "@/components/blocks/navbar-02";
import { Pricing01 } from "@/components/blocks/pricing-01";
import { Testimonials03 } from "@/components/blocks/testimonials-03";
/**
 * Keystone 01 — a "blueprint" landing page for a made-up API workbench:
 * dashed guide rails run the full height of the page, a divider with nodes
 * marks where each section starts, and headlines turn serif for their key
 * phrase.
 *
 * Keystone's own blocks (navbar-02, hero-08, logos-02, features-04,
 * testimonials-03) are drawn for the rails; the reused ones (pricing-01,
 * faq-01, cta-01, footer-01) sit inside GuideRails here. The page's teal brand
 * comes from keystone-01.css, which every block picks up through the tokens.
 */
import { GuideRails } from "@/components/effects/guide-rails";

import "./keystone-01.css";

export function Keystone01() {
  return (
    <div class="page-keystone min-h-screen bg-background">
      <Navbar02 />
      <main>
        <Hero08 />
        <Logos02 />
        <div id="workbench" class="scroll-mt-14">
          <Features04 />
        </div>
        <div id="customers" class="scroll-mt-14">
          <Testimonials03 />
        </div>
        <GuideRails id="pricing" class="scroll-mt-14">
          <Pricing01 />
        </GuideRails>
        <GuideRails id="faq" class="scroll-mt-14">
          <Faq01 />
        </GuideRails>
        <GuideRails bottom>
          <Cta01 />
        </GuideRails>
      </main>
      <Footer01
        name="Keystone"
        logo={<KeystoneMark class="size-6 text-brand" />}
        tagline="One workbench for the whole life of an API: design, mock, test, document."
      />
    </div>
  );
}
