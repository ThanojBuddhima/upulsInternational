import type { Metadata } from "next";
import { FittingForm } from "@/components/FittingForm";
import { PageHero } from "@/components/PageHero";
import { contactDetails, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Request a private consultation with Upul's International.",
};

const details = [
  { label: "Business", value: site.name },
  { label: "Telephone", value: contactDetails.phone },
  { label: "WhatsApp", value: contactDetails.whatsapp },
  { label: "Email", value: contactDetails.email },
  { label: "Studio", value: contactDetails.address },
  { label: "Hours", value: contactDetails.hours },
].filter((item) => item.value);

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Begin with a conversation."
        lede="Every distinguished garment begins with understanding the individual. The house welcomes a conversation about the occasion and what the garment has to do."
        image="/images/finishing.jpg"
        alt="Editorial photograph of a finished suit in a quiet room."
      />
      <section id="expect" data-nav="light" className="scroll-mt-28 bg-cream px-6 py-16 lg:py-20">
        <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="eyebrow text-gold">The house</p>
            <h2 className="mt-3 font-serif text-4xl">How to reach the studio</h2>
            <dl className="mt-8 space-y-4">
              {details.map((item) => (
                <div key={item.label}>
                  <dt className="text-[11px] tracking-[0.16em] text-ink/50 uppercase">{item.label}</dt>
                  <dd className="mt-1 text-base leading-7">{item.value}</dd>
                </div>
              ))}
            </dl>
            {contactDetails.phone || contactDetails.email || contactDetails.address ? null : (
              <p className="mt-6 leading-7 text-ink/75">
                Telephone, WhatsApp, email, studio address, and hours are left blank until they are
                supplied. No number or address on this page has been invented.
              </p>
            )}
            <p className="mt-6 text-sm leading-7 text-muted">
              A map will be added only when a studio address is provided.
            </p>
          </div>
          <div className="bg-white px-6 py-8 sm:px-8">
            <p className="eyebrow text-gold">Enquiry</p>
            <h2 className="mt-3 font-serif text-3xl">Book a private consultation</h2>
            <p className="mt-4 text-sm leading-7 text-muted">
              The form checks the fields on this page. It does not send an email until a mail
              service is connected.
            </p>
            <div className="mt-8">
              <FittingForm variant="full" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
