import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { articles } from "@/content/journal";

export const metadata: Metadata = {
  title: "Journal",
  description: "Draft notes on tailoring from Upul's International, written for review.",
};

export default function JournalPage() {
  return (
    <>
      <PageHero
        eyebrow="The journal"
        title="The art of timeless tailoring."
        lede="Draft notes on proportion, cloth, and the wedding suit. Each one is marked for review."
        image="/images/founder-fabric.jpg"
        alt="Editorial photograph of wool cloth on a work table."
      />
      <section data-nav="light" className="bg-paper px-6 py-16 lg:py-24">
        <ul className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">
          {articles.map((article) => (
            <li key={article.slug} className="bg-white">
              <Link href={`/journal/${article.slug}`} className="group block h-full">
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={article.image}
                    alt={article.alt}
                    fill
                    className="object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
                    sizes="(min-width: 768px) 30vw, 100vw"
                  />
                </div>
                <div className="px-5 py-6">
                  <p className="text-[11px] tracking-[0.16em] text-muted uppercase">
                    {article.eyebrow} · {article.date}
                  </p>
                  <h2 className="mt-3 font-serif text-3xl transition-colors duration-300 group-hover:text-gold">
                    {article.title}
                  </h2>
                  <span className="mt-3 block h-px w-8 bg-gold/40 transition-all duration-500 group-hover:w-16 group-hover:bg-gold" />
                  <p className="mt-3 text-sm leading-7 text-ink/75">{article.excerpt}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
