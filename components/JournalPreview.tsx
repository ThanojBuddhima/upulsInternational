import Image from "next/image";
import Link from "next/link";
import { articles } from "@/content/journal";

export function JournalPreview() {
  return (
    <section data-nav="dark" className="bg-[#00001a] px-6 py-20 text-cream lg:py-24">
      <div className="mx-auto max-w-6xl">
        <p className="eyebrow text-gold-bright">The journal</p>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-serif text-4xl md:text-5xl">The art of timeless tailoring</h2>
          <Link
            href="/journal"
            className="text-xs tracking-[0.16em] uppercase transition-colors duration-300 hover:text-gold-bright"
          >
            All stories
          </Link>
        </div>
        <p className="mt-5 max-w-xl text-sm leading-7 text-cream/75">
          Draft notes on elegance, proportion, cloth, and the wedding suit. They are marked for review.
        </p>
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {articles.slice(0, 3).map((article) => (
            <li key={article.slug}>
              <Link href={`/journal/${article.slug}`} className="group block">
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={article.image}
                    alt={article.alt}
                    fill
                    className="object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
                    sizes="(min-width: 768px) 30vw, 100vw"
                  />
                </div>
                <p className="mt-4 text-[11px] tracking-[0.16em] text-cream/60 uppercase">
                  {article.eyebrow} · {article.date}
                </p>
                <h3 className="mt-2 font-serif text-2xl transition-colors duration-300 group-hover:text-gold-bright">
                  {article.title}
                </h3>
                <span className="mt-3 block h-px w-8 bg-gold-bright/40 transition-all duration-500 group-hover:w-16 group-hover:bg-gold-bright" />
                <p className="mt-2 text-sm leading-6 text-cream/75">{article.excerpt}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
