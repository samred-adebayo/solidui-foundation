/**
 * CTA 03 — a closing waitlist panel: a dusk sky over the same dithered
 * landscape as the hero (sun on the other side), a short headline, and an
 * email form.
 *
 * The panel is forced dark so it reads the same in both themes. The form only
 * prevents its default submit; wire it to your waitlist. Placeholder copy for
 * a made-up product, Errand.
 */
import { DitherBackground } from "@/components/effects/dither-background";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Cta03() {
  return (
    <section class="bg-background px-3 pb-3 sm:px-4 sm:pb-4">
      <div class="dark relative isolate overflow-hidden rounded-3xl bg-[linear-gradient(180deg,oklch(0.24_0.05_265)_0%,oklch(0.42_0.09_300)_50%,oklch(0.72_0.11_40)_100%)] px-6 pt-20 pb-64 text-center sm:pt-24 sm:pb-96">
        <DitherBackground
          field="terrain"
          cell={3}
          speed={0.4}
          sun={0.14}
          class="-z-10 text-[oklch(0.96_0.03_80/0.7)]"
        />
        <p class="font-mono text-[11px] tracking-[0.25em] text-white/70 uppercase">
          [ Early access ]
        </p>
        <h2 class="mx-auto mt-5 max-w-2xl text-4xl font-semibold tracking-tight text-balance text-white sm:text-6xl">
          Your to-do list,{" "}
          <span class="font-serif font-normal italic">done by Friday</span>
        </h2>
        <form
          class="mx-auto mt-10 flex max-w-md flex-col gap-2 sm:flex-row"
          onSubmit={(event) => event.preventDefault()}
        >
          <label for="cta-03-email" class="sr-only">
            Email address
          </label>
          <Input
            id="cta-03-email"
            type="email"
            required
            placeholder="you@email.com"
            class="h-11 rounded-full border-white/25 bg-black/30 px-5 text-white backdrop-blur-md placeholder:text-white/55"
          />
          <Button
            type="submit"
            class="h-11 rounded-full bg-white px-6 text-black hover:bg-white/90"
          >
            Join the waitlist
          </Button>
        </form>
        <p class="mt-3 font-mono text-[11px] tracking-wider text-white/55">
          Free while in beta · leave any time
        </p>
      </div>
    </section>
  );
}
