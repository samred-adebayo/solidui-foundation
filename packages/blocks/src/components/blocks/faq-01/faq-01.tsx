/**
 * FAQ 01 — a short intro and a way to reach a person on the left, the
 * questions in an accordion on the right. The first answer starts open so the
 * section never looks empty.
 *
 * Built on Solid Arc's Accordion: keyboard navigation, focus handling and the
 * open/close animation come with it. Edit FAQS; answers can be any markup.
 * Placeholder questions for a made-up product.
 */
import MessageCircle from "lucide-solid/icons/message-circle";
import { For } from "solid-js";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

const FAQS = [
  {
    question: "Is there a free plan?",
    answer:
      "Yes. Starter is free forever for one person and three projects, with no card required. Upgrade only when you need more seats or volume.",
  },
  {
    question: "How does billing work for teams?",
    answer:
      "You pay per seat per month, billed monthly or yearly. Adding a teammate mid-cycle is prorated to the day, and removing one credits the rest of the period.",
  },
  {
    question: "Can we self-host?",
    answer:
      "Business customers can run Relay in their own cloud account. We ship it as a container and a Terraform module, and we support the upgrade path.",
  },
  {
    question: "Where is our data stored?",
    answer:
      "In the region you choose when you create a workspace: US, EU or APAC. Data never leaves that region, backups included.",
  },
  {
    question: "Do you offer discounts for startups or nonprofits?",
    answer:
      "Yes: 50% off Pro for the first year for companies under two years old, and free Pro for registered nonprofits. Write to us with a link and we will set it up.",
  },
  {
    question: "What happens if we cancel?",
    answer:
      "Your workspace stays readable for 30 days, and you can export everything at any time, during or after. After 30 days it is deleted for good.",
  },
];

export function Faq01() {
  return (
    <section class="bg-background py-24">
      <div class="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <div>
          <p class="text-sm font-medium text-brand">FAQ</p>
          <h2 class="mt-3 text-3xl font-semibold tracking-tight text-balance text-foreground sm:text-4xl">
            Questions, answered
          </h2>
          <p class="mt-4 text-base text-pretty text-muted-foreground">
            Everything people usually ask before they sign up. Something missing? A real
            person reads every message.
          </p>
          <Button
            variant="outline"
            class="mt-8"
            asChild={(p) => <a href="#contact" {...p()} />}
          >
            <MessageCircle />
            Talk to us
          </Button>
        </div>

        <Accordion
          defaultValue={["faq-0"]}
          class="divide-y divide-border border-y border-border"
        >
          <For each={FAQS}>
            {(faq, i) => (
              <AccordionItem value={`faq-${i()}`}>
                <AccordionTrigger class="py-5 text-left text-base font-medium">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent class="pb-5 text-sm leading-relaxed text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            )}
          </For>
        </Accordion>
      </div>
    </section>
  );
}
