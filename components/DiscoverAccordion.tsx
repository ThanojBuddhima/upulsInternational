"use client";

import CollapsingCards from "@/components/ui/cue-collapsing-cards-accordion";
import { Pill } from "@/components/Pill";
import { discoverPanels } from "@/content/home";

export function DiscoverAccordion() {
  return (
    <section data-nav="light" className="bg-cream px-5 py-16 sm:px-8 lg:px-20 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <p className="eyebrow text-center text-gold">The craft</p>
        <h2 className="mt-4 text-center font-serif text-4xl text-ink md:text-6xl">
          Where precision meets craftsmanship
        </h2>
        <div className="mt-8 flex justify-center">
          <Pill href="/craft">Discover our craft</Pill>
        </div>
        <div className="mt-10">
          <CollapsingCards items={discoverPanels} />
        </div>
      </div>
    </section>
  );
}
