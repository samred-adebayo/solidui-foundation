/**
 * Errand 01 — a landing page for a made-up personal AI agent: dusk skies over
 * dithered, slowly drifting landscapes top and bottom, mono eyebrows,
 * headlines that appear letter by letter, the agent's live activity feed,
 * four steps around an emblem, and a tinted carousel of use cases.
 *
 * Errand's violet comes from errand-01.css; the landscape panels are forced
 * dark and pick up the dark brand through the `.page-errand .dark` rule.
 */
import { Carousel01 } from "@/components/blocks/carousel-01";
import { Cta03 } from "@/components/blocks/cta-03";
import { Faq01 } from "@/components/blocks/faq-01";
import { Footer01 } from "@/components/blocks/footer-01";
import { Hero11 } from "@/components/blocks/hero-11";
import { ErrandMark, Navbar05 } from "@/components/blocks/navbar-05";
import { Steps02 } from "@/components/blocks/steps-02";

import "./errand-01.css";

export function Errand01() {
  return (
    <div class="page-errand min-h-screen bg-background">
      <Navbar05 />
      <main>
        <Hero11 />
        <div id="how-it-works" class="scroll-mt-16">
          <Steps02 />
        </div>
        <div id="use-cases" class="scroll-mt-16">
          <Carousel01 />
        </div>
        <div id="faq" class="scroll-mt-16">
          <Faq01 />
        </div>
        <div id="waitlist" class="scroll-mt-16">
          <Cta03 />
        </div>
      </main>
      <Footer01
        name="Errand"
        logo={<ErrandMark class="size-6 text-brand" />}
        tagline="A personal agent for the errands that eat your evenings."
      />
    </div>
  );
}
