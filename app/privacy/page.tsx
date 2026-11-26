import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How Upul's International treats the details of a fitting request.",
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Policies"
        title="Privacy"
        lede="What the house does with the details of an appointment."
        image="/images/consultation.jpg"
        alt="Editorial photograph of a consultation table."
      />
      <section data-nav="light" className="bg-cream px-6 py-16">
        <div className="mx-auto max-w-2xl space-y-5 text-base leading-8 text-ink/80">
          <p>
            A fitting request asks for your name, a way to reply, the service you want, and a date you
            prefer. Those details exist so the atelier can arrange a private appointment.
          </p>
          <p>
            On this site the request is confirmed on your screen and is not stored and not emailed. When
            delivery to the atelier is connected, the same details will be used only to answer you and to
            keep the appointment.
          </p>
          <p>The house does not sell appointment details, and it does not publish a client list.</p>
        </div>
      </section>
    </>
  );
}
