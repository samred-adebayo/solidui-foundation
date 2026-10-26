/**
 * Shellwork 01 — a landing page for a made-up CLI agent runtime: a mono
 * announcement bar, a serif headline over deep brand-tinted panels with a
 * terminal that plays an agent session, a capability ticker, a sticky
 * feature column, an always-dark "how it works" with orbit diagrams, and an
 * install-command close.
 *
 * Shellwork's electric blue comes from shellwork-01.css. Sections that force
 * dark (`class="dark"`) get the dark brand too, via the `.page-shellwork .dark`
 * rule there.
 */
import { Announcement01 } from "@/components/blocks/announcement-01";
import { Cta02 } from "@/components/blocks/cta-02";
import { Faq01 } from "@/components/blocks/faq-01";
import { Features05 } from "@/components/blocks/features-05";
import { Footer01 } from "@/components/blocks/footer-01";
import { Hero09 } from "@/components/blocks/hero-09";
import { Logos01 } from "@/components/blocks/logos-01";
import { Navbar03, ShellworkMark } from "@/components/blocks/navbar-03";
import { Steps01 } from "@/components/blocks/steps-01";
import { Ticker01 } from "@/components/blocks/ticker-01";

import "./shellwork-01.css";

export function Shellwork01() {
  return (
    <div class="page-shellwork min-h-screen bg-background">
      <Announcement01 />
      <Navbar03 />
      <main>
        <Hero09 />
        <Ticker01 />
        <Logos01 />
        <div id="features" class="scroll-mt-16">
          <Features05 />
        </div>
        <Steps01 />
        <div id="faq" class="scroll-mt-16 border-t border-border">
          <Faq01 />
        </div>
        <div id="install" class="scroll-mt-16">
          <Cta02 />
        </div>
      </main>
      <Footer01
        name="Shellwork"
        logo={<ShellworkMark class="size-6 text-foreground" />}
        tagline="Coding agents that run in your terminal, with your tools and your rules."
      />
    </div>
  );
}
