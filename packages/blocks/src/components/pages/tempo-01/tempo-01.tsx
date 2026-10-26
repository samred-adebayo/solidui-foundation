/**
 * Tempo 01 — a soft, warm landing page for a made-up project tracker: a
 * floating pill navbar, pastel glows at the edges of the hero, the app live
 * inside a turning gradient ring, a drifting logo line, timeline and workload
 * rows, a rotating "Say goodbye to…" statement, and the shared testimonials,
 * pricing, FAQ, CTA and footer.
 *
 * The violet brand and the warm off-white surface come from tempo-01.css, so
 * the reused blocks pick them up too.
 */
import { Cta01 } from "@/components/blocks/cta-01";
import { Faq01 } from "@/components/blocks/faq-01";
import { Features06 } from "@/components/blocks/features-06";
import { Footer01 } from "@/components/blocks/footer-01";
import { Hero10 } from "@/components/blocks/hero-10";
import { Logos03 } from "@/components/blocks/logos-03";
import { Navbar04, TempoMark } from "@/components/blocks/navbar-04";
import { Pricing01 } from "@/components/blocks/pricing-01";
import { Statement01 } from "@/components/blocks/statement-01";
import { Testimonials01 } from "@/components/blocks/testimonials-01";

import "./tempo-01.css";

export function Tempo01() {
  return (
    <div class="page-tempo min-h-screen bg-background pt-4">
      <Navbar04 />
      <main class="-mt-18">
        <div id="product">
          <Hero10 />
        </div>
        <Logos03 />
        <div id="features" class="scroll-mt-24">
          <Features06 />
        </div>
        <Statement01 />
        <Testimonials01 />
        <div id="pricing" class="scroll-mt-24">
          <Pricing01 />
        </div>
        <div id="faq" class="scroll-mt-24">
          <Faq01 />
        </div>
        <div id="start" class="scroll-mt-24">
          <Cta01 />
        </div>
      </main>
      <Footer01
        name="Tempo"
        logo={<TempoMark class="size-6 text-brand" />}
        tagline="Plans, tasks and timelines in one calm place."
      />
    </div>
  );
}
