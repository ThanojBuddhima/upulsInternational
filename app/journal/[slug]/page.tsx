import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { Pill } from "@/components/Pill";
import { articles, getArticle } from "@/content/journal";

type Props = { params: Promise<{ slug: string }> };

export const instant = false;

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return { title: "Journal" };
  return { title: article.title, description: article.excerpt };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const others = articles.filter((item) => item.slug !== article.slug);

  return (
    <>
      <PageHero
        eyebrow={`${article.eyebrow} · ${article.date}`}
        title={article.title}
        lede={article.excerpt}
        image={article.image}
        alt={article.alt}
      />
      <article data-nav="light" className="bg-cream px-6 py-16 lg:py-20">
        <div className="mx-auto max-w-2xl space-y-6">
          {article.draft ? (
            <p className="eyebrow text-gold">Draft for review</p>
          ) : null}
          {article.paragraphs.map((paragraph) => (
            <p key={paragraph} className="text-base leading-8 text-ink/85">
              {paragraph}
            </p>
          ))}
          <div className="pt-6">
            <Pill href="/contact">Book a consultation</Pill>
          </div>
        </div>
      </article>
      <section data-nav="light" className="bg-paper px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-serif text-3xl">More from the house</h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {others.map((item) => (
              <li key={item.slug}>
                <Link
                  href={`/journal/${item.slug}`}
                  className="group block border-t-2 border-transparent bg-white px-6 py-6 transition-colors duration-300 hover:border-gold"
                >
                  <p className="text-[11px] tracking-[0.16em] text-muted uppercase">{item.date}</p>
                  <p className="mt-2 font-serif text-2xl transition-colors duration-300 group-hover:text-gold">
                    {item.title}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
