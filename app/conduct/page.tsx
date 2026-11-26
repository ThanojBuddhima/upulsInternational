import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Conduct",
  description: "How people are treated in the atelier of Upul's International.",
};

export default function ConductPage() {
  return (
    <>
      <PageHero
        eyebrow="Policies"
        title="Conduct"
        lede="A fitting is a private hour, and it is conducted with dignity."
        image="/images/fitting-room.jpg"
        alt="Editorial photograph of a fitting room."
      />
      <section data-nav="light" className="bg-cream px-6 py-16">
        <p className="mx-auto max-w-2xl text-base leading-8 text-ink/80">
          Everyone who comes to the bench — client, cutter, or guest — is treated with courtesy and
          privacy. The house does not comment on a body, rush a measure, or repeat what was said in the
          room.
        </p>
      </section>
    </>
  );
}
