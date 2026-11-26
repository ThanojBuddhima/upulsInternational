import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { Pill } from "@/components/Pill";
import { storyChapters, storyPictures, storyQuote } from "@/content/story";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "The story of Upul, founder of Upul's International, and a tailoring practice in Sri Lanka guided by British principles.",
};

export default function StoryPage() {
  return (
    <>
      <PageHero
        eyebrow="Our story"
        title="A personal pursuit of the art of tailoring."
        lede="An appreciation for craftsmanship. A commitment to individuality. An enduring belief in timeless elegance."
        image="/images/founder-hero.jpg"
        alt="Editorial photograph of a tailor at a cutting table. Not a portrait of a client."
      />

      <section data-nav="light" className="bg-cream px-6 py-16 lg:py-20">
        <figure className="mx-auto max-w-3xl text-center">
          <blockquote className="font-serif text-3xl leading-snug text-ink md:text-4xl">
            “{storyQuote.text}”
          </blockquote>
          <figcaption className="mt-6 text-sm tracking-wide text-ink/70">
            {storyQuote.name}, {storyQuote.role}
          </figcaption>
        </figure>
      </section>

      <section data-nav="light" className="bg-paper px-6 py-16 lg:py-24">
        <div className="mx-auto max-w-3xl space-y-16">
          {storyChapters.map((chapter) => (
            <article key={chapter.id} id={chapter.id} className="scroll-mt-28">
              <p className="eyebrow text-gold">{chapter.label}</p>
              <h2 className="mt-3 font-serif text-4xl">{chapter.title}</h2>
              <div className="mt-6 space-y-4">
                {chapter.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="text-base leading-8 text-ink/80">
                    {paragraph}
                  </p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section data-nav="light" className="bg-cream px-6 py-16 lg:py-20">
        <div className="mx-auto max-w-6xl">
          <p className="eyebrow text-gold">Photographs</p>
          <h2 className="mt-3 font-serif text-4xl">Until the house’s own pictures are here</h2>
          <p className="mt-4 max-w-2xl leading-7 text-muted">
            These are editorial studies. They are not photographs of Upul or of his clients.
          </p>
          <ul className="mt-10 grid grid-cols-2">
            {storyPictures.map((picture) => (
              <li key={picture.src} className="relative h-64 sm:h-96">
                <Image src={picture.src} alt={picture.alt} fill className="object-cover" sizes="50vw" />
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <Pill href="/contact">Book a consultation</Pill>
          </div>
        </div>
      </section>
    </>
  );
}
