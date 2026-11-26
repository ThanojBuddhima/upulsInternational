import Image from "next/image";
import { philosophy } from "@/content/home";

export function Philosophy() {
  return (
    <section data-nav="light" className="bg-white px-6 py-20 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <p className="eyebrow text-center text-gold">The philosophy</p>
        <h2 className="mt-4 text-center font-serif text-4xl md:text-5xl">Defined by timelessness.</h2>
        <p className="mx-auto mt-5 max-w-2xl text-center font-serif text-xl leading-8 text-ink/80">
          Fashion may change, but true elegance endures.
        </p>
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {philosophy.map((item) => (
            <li key={item.title} className="group overflow-hidden bg-paper">
              <div className="relative h-52 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  className="object-cover grayscale-[60%] transition duration-700 ease-out group-hover:scale-[1.04] group-hover:grayscale-0"
                  sizes="(min-width: 768px) 30vw, 100vw"
                />
              </div>
              <div className="h-px bg-ink/10 transition-colors duration-500 group-hover:bg-gold" />
              <div className="px-5 py-6">
                <h3 className="font-serif text-3xl transition-colors duration-300 group-hover:text-gold">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-ink/75">{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
