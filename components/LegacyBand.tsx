import Image from "next/image";
import { Pill } from "@/components/Pill";

export function LegacyBand() {
  return (
    <section data-nav="light" className="bg-cream">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 md:grid-cols-2 md:gap-16 lg:py-24">
        <div>
          <p className="eyebrow text-gold">Our story</p>
          <h2 className="mt-5 font-serif text-4xl leading-tight text-ink md:text-5xl">
            The man behind the craft.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-8 text-muted md:text-lg">
            For Upul, tailoring is a personal pursuit shaped by experience and by a working knowledge
            of British-standard practice. Every garment begins with the client, the occasion, and
            the cloth that can actually be sourced for it.
          </p>
          <div className="mt-8">
            <Pill href="/story">Read our story</Pill>
          </div>
        </div>
        <div className="group relative aspect-[4/5] overflow-hidden">
          <Image
            src="/images/founder-portrait.jpg"
            alt="Editorial portrait used until a photograph of the founder is supplied."
            fill
            className="object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
            sizes="(min-width: 768px) 40vw, 100vw"
          />
        </div>
      </div>
    </section>
  );
}
