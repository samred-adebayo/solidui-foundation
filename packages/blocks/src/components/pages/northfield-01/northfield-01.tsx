/**
 * Northfield 01 — an editorial landing page for a made-up advisory firm:
 * serif headlines, warm grain-gradient panels standing in for photography,
 * frosted chips, an advisor chat, services as rows, a client quote and a
 * closing card of intro slots.
 *
 * The lime accent and paper-white surface come from northfield-01.css.
 */
import { Cta05 } from "@/components/blocks/cta-05";
import { Footer01 } from "@/components/blocks/footer-01";
import { Hero14 } from "@/components/blocks/hero-14";
import { Navbar08, NorthfieldMark } from "@/components/blocks/navbar-08";
import { Quote01 } from "@/components/blocks/quote-01";
import { Services02 } from "@/components/blocks/services-02";

import "./northfield-01.css";

export function Northfield01() {
  return (
    <div class="page-northfield min-h-screen bg-background">
      <Navbar08 />
      <main>
        <Hero14 />
        <div id="services" class="scroll-mt-16">
          <Services02 />
        </div>
        <div id="clients" class="scroll-mt-16">
          <Quote01 />
        </div>
        <div id="contact" class="scroll-mt-16">
          <Cta05 />
        </div>
      </main>
      <Footer01
        name="Northfield"
        logo={<NorthfieldMark class="size-5 text-foreground" />}
        tagline="Independent advisory for founder-led companies."
      />
    </div>
  );
}
