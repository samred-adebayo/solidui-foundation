/**
 * Lattice 01 — a landing page for a made-up AI studio: capsule navigation, a
 * split headline over a big multi-colour gradient panel holding a working
 * agent flow builder, a logo cloud, numbered service cards, a row of big
 * numbers, and the shared testimonials, FAQ, CTA and footer.
 *
 * The magenta brand comes from lattice-01.css, so the reused blocks pick it
 * up too.
 */
import { Cta01 } from "@/components/blocks/cta-01";
import { Faq01 } from "@/components/blocks/faq-01";
import { Footer01 } from "@/components/blocks/footer-01";
import { Hero13 } from "@/components/blocks/hero-13";
import { Logos01 } from "@/components/blocks/logos-01";
import { LatticeMark, Navbar07 } from "@/components/blocks/navbar-07";
import { Services01 } from "@/components/blocks/services-01";
import { Stats02 } from "@/components/blocks/stats-02";
import { Testimonials01 } from "@/components/blocks/testimonials-01";

import "./lattice-01.css";

export function Lattice01() {
  return (
    <div class="page-lattice min-h-screen bg-background">
      <Navbar07 />
      <main>
        <div id="work">
          <Hero13 />
        </div>
        <Logos01 />
        <div id="services" class="scroll-mt-16">
          <Services01 />
        </div>
        <div id="results" class="scroll-mt-16">
          <Stats02 />
          <Testimonials01 />
        </div>
        <div id="faq" class="scroll-mt-16">
          <Faq01 />
        </div>
        <div id="contact" class="scroll-mt-16">
          <Cta01 />
        </div>
      </main>
      <Footer01
        name="Lattice"
        logo={<LatticeMark class="size-6 text-brand" />}
        tagline="We design, ship and run AI agents for operations teams."
      />
    </div>
  );
}
