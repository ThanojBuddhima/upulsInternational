import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { collections } from "@/content/collections";

export const metadata: Metadata = {
  title: "Collections",
  description:
    "Wedding attire, formalwear, evening clothes, and individually tailored garments from Upul's International.",
};

export default function CollectionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our collections"
        title="Considered for every occasion."
        lede="Timeless designs for weddings, formal occasions, and the days that have to be remembered."
        image="/images/wedding-attire.jpg"
        alt="Editorial photograph of a navy wedding suit."
      />
      <section data-nav="light" className="bg-paper px-6 py-16 lg:py-24">
        <ul className="mx-auto grid max-w-6xl gap-8">
          {collections.map((item, index) => (
            <li
              key={item.slug}
              id={item.slug}
              className="group grid items-center gap-6 bg-white md:grid-cols-2"
            >
              <div
                className={`relative h-72 overflow-hidden md:h-full md:min-h-[320px] ${index % 2 === 1 ? "md:order-2" : ""}`}
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  className="object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
                  sizes="(min-width: 768px) 50vw, 100vw"
                />
              </div>
              <div className="px-6 py-8 md:px-10">
                <p className="eyebrow text-gold">{item.eyebrow}</p>
                <h2 className="mt-3 font-serif text-4xl transition-colors duration-300 group-hover:text-gold">
                  {item.title}
                </h2>
                <p className="mt-4 max-w-md leading-7 text-ink/75">{item.summary}</p>
                <Link
                  href={`/collections/${item.slug}`}
                  className="mt-6 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase underline decoration-gold underline-offset-4"
                >
                  Explore {item.title}
                  <span aria-hidden="true" className="no-underline transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
