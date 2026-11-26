import Image from "next/image";
import { Pill } from "@/components/Pill";

export function Hero() {
  return (
    <section data-nav="dark" className="relative flex min-h-svh items-center justify-center overflow-hidden">
      <Image
        src="/images/founder-hero.jpg"
        alt="Editorial photograph of a tailor examining a navy jacket. Not a portrait of a client."
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative z-10 mx-auto max-w-4xl px-6 pt-20 text-center text-cream">
        <p className="eyebrow text-gold-bright">The house of bespoke tailoring</p>
        <h1 className="mt-5 font-serif text-[clamp(2.6rem,6vw,4.6rem)] leading-[1.08] font-normal">
          A personal pursuit of the art of tailoring.
        </h1>
        <p className="mt-6 text-lg font-medium text-cream/95">Defined by timelessness.</p>
        <div className="mt-8">
          <Pill href="/story">Discover our story</Pill>
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-center text-cream/80">
        <p className="text-[11px] tracking-[0.32em]">SCROLL</p>
        <span className="mx-auto mt-3 block h-10 w-px bg-cream/70" />
      </div>
    </section>
  );
}
