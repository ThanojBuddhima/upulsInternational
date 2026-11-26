import Image from "next/image";
import { experiences } from "@/content/home";
import { Pill } from "@/components/Pill";

export function ExperienceBand() {
  return (
    <section data-nav="dark" className="bg-[#00001a] px-6 py-20 text-cream lg:py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="max-w-3xl font-serif text-4xl leading-tight md:text-5xl">
          Your occasion. Your identity. Your suit.
        </h2>
        <p className="mt-5 max-w-2xl leading-7 text-cream/75">
          An exceptional garment begins with a conversation. A consultation is private, and it is
          booked rather than taken from a rail.
        </p>
        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {experiences.map((item) => (
            <article key={item.title} className="group">
              <div className="relative h-72 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  className="object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
                  sizes="(min-width: 1024px) 50vw, 100vw"
                />
              </div>
              <p className="eyebrow mt-6 text-gold-bright">{item.eyebrow}</p>
              <h3 className="mt-3 font-serif text-3xl transition-colors duration-300 group-hover:text-gold-bright">
                {item.title}
              </h3>
              <p className="mt-3 max-w-md text-sm leading-7 text-cream/80">{item.text}</p>
              <div className="mt-6">
                <Pill href={item.href} tone={item.href === "/contact" ? "bright" : "line"}>
                  {item.cta}
                </Pill>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
