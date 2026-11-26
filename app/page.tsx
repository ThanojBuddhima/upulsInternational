import { CollectionStrip } from "@/components/CollectionStrip";
import { DiscoverAccordion } from "@/components/DiscoverAccordion";
import { ExperienceBand } from "@/components/ExperienceBand";
import { FittingForm } from "@/components/FittingForm";
import { Hero } from "@/components/Hero";
import { JournalPreview } from "@/components/JournalPreview";
import { LegacyBand } from "@/components/LegacyBand";
import { Looks } from "@/components/Looks";
import { Philosophy } from "@/components/Philosophy";

export default function HomePage() {
  return (
    <>
      <Hero />
      <LegacyBand />
      <DiscoverAccordion />
      <Philosophy />
      <CollectionStrip />
      <Looks />
      <ExperienceBand />
      <section data-nav="light" className="bg-white px-6 py-20 lg:py-24">
        <div className="mx-auto max-w-xl text-center">
          <p className="eyebrow text-gold">The consultation</p>
          <h2 className="mt-4 font-serif text-4xl md:text-5xl">Begin with a conversation</h2>
          <p className="mt-4 leading-7 text-muted">
            Leave a name, the occasion, and a date you prefer. The full enquiry, with a telephone
            number and a message, is on the contact page.
          </p>
          <div className="mt-10">
            <FittingForm variant="teaser" />
          </div>
        </div>
      </section>
      <JournalPreview />
    </>
  );
}
