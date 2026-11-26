import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { Pill } from "@/components/Pill";
import { collections, getCollection } from "@/content/collections";

type Props = { params: Promise<{ slug: string }> };

export const instant = false;

export function generateStaticParams() {
  return collections.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = getCollection(slug);
  if (!item) return { title: "Collection" };
  return { title: item.title, description: item.summary };
}

export default async function CollectionPage({ params }: Props) {
  const { slug } = await params;
  const item = getCollection(slug);
  if (!item) notFound();

  return (
    <>
      <PageHero eyebrow={item.eyebrow} title={item.title} lede={item.summary} image={item.image} alt={item.alt} />
      <section data-nav="light" className="bg-cream px-6 py-16 lg:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
          <div>
            <h2 className="font-serif text-3xl">What is made</h2>
            <ul className="mt-6 space-y-4">
              {item.made.map((point) => (
                <li key={point} className="border-t border-ink/10 pt-4 text-sm leading-7 text-ink/80">
                  {point}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-serif text-3xl">How it is cut</h2>
            <ul className="mt-6 space-y-4">
              {item.cut.map((point) => (
                <li key={point} className="border-t border-ink/10 pt-4 text-sm leading-7 text-ink/80">
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section data-nav="dark" className="bg-[#00001a] px-6 py-16 text-cream">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-xl">
            <p className="eyebrow text-gold-bright">Time</p>
            <p className="mt-4 font-serif text-3xl leading-snug">{item.time}</p>
          </div>
          <Pill href="/contact" tone="bright">
            Book a consultation
          </Pill>
        </div>
      </section>
    </>
  );
}
