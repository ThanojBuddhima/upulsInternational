import Image from "next/image";
import Link from "next/link";
import { collections } from "@/content/collections";

const featured = collections;

export function CollectionStrip() {
  return (
    <section data-nav="light" className="bg-paper px-6 py-20 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <p className="eyebrow text-center text-gold">Our collections</p>
        <h2 className="mt-4 text-center font-serif text-4xl md:text-5xl">Considered for every occasion</h2>
        <div className="mt-10 grid grid-cols-2 gap-2 sm:gap-3">
          {featured.map((item) => (
            <Link
              key={item.slug}
              href={`/collections/${item.slug}`}
              className="group relative h-72 overflow-hidden sm:h-[420px]"
            >
              <Image
                src={item.image}
                alt={item.alt}
                fill
                className="object-cover grayscale-[60%] transition duration-700 ease-out group-hover:scale-[1.04] group-hover:grayscale-0"
                sizes="(min-width: 768px) 40vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/20 transition-opacity duration-500 group-hover:opacity-70" />
              <div className="absolute right-0 bottom-0 left-0 p-4 text-cream sm:p-6">
                <p className="text-[10px] tracking-[0.2em] text-cream/70 uppercase">{item.eyebrow}</p>
                <h3 className="mt-2 font-serif text-xl transition-colors duration-300 group-hover:text-gold-bright sm:text-3xl">
                  {item.title}
                </h3>
                <p className="mt-3 flex items-center gap-2 text-xs tracking-[0.16em] uppercase opacity-0 transition-opacity duration-300 group-hover:opacity-100 max-sm:opacity-100">
                  Explore
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </p>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link
            href="/collections"
            className="text-xs font-semibold tracking-[0.16em] uppercase underline decoration-gold underline-offset-4"
          >
            Explore collections
          </Link>
        </div>
      </div>
    </section>
  );
}
