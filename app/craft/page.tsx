import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { Pill } from "@/components/Pill";
import { craftStages } from "@/content/craft";

export const metadata: Metadata = {
  title: "The Craft",
  description:
    "The five stages of a garment at Upul's International, from the first conversation to the finished suit.",
};

export default function CraftPage() {
  return (
    <>
      <PageHero
        eyebrow="The craft"
        title="Where precision meets craftsmanship."
        lede="Every garment begins with an idea and takes shape through experience, thoughtful decisions, and attention to detail."
        image="/images/construction.jpg"
        alt="Editorial photograph of a jacket on a dress form."
      />
      <section data-nav="light" className="bg-paper px-6 py-16 lg:py-24">
        <ul className="mx-auto grid max-w-6xl gap-8">
          {craftStages.map((stage, index) => (
            <li
              key={stage.id}
              id={stage.id}
              className="group scroll-mt-28 grid items-center gap-6 bg-white md:grid-cols-2"
            >
              <div
                className={`relative h-72 overflow-hidden md:h-full md:min-h-[320px] ${index % 2 === 1 ? "md:order-2" : ""}`}
              >
                <Image
                  src={stage.image}
                  alt={stage.alt}
                  fill
                  className="object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
                  sizes="(min-width: 768px) 50vw, 100vw"
                />
              </div>
              <div className="px-6 py-8 md:px-10">
                <p className="font-serif text-3xl text-gold">{stage.number}</p>
                <h2 className="mt-3 font-serif text-4xl transition-colors duration-300 group-hover:text-gold">
                  {stage.title}
                </h2>
                <p className="mt-4 max-w-md leading-7 text-ink/75">{stage.text}</p>
                <ul className="mt-6 max-w-md space-y-3">
                  {stage.points.map((point) => (
                    <li key={point} className="border-t border-ink/10 pt-3 text-sm leading-7 text-ink/80">
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <section data-nav="dark" className="bg-[#00001a] px-6 py-16 text-cream">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-xl">
            <p className="eyebrow text-gold-bright">The next step</p>
            <p className="mt-4 font-serif text-3xl leading-snug">
              The craft begins with a conversation about the occasion.
            </p>
          </div>
          <Pill href="/contact" tone="bright">
            Book a consultation
          </Pill>
        </div>
      </section>
    </>
  );
}
