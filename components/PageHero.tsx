import Image from "next/image";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  lede?: string;
  image: string;
  alt: string;
};

export function PageHero({ eyebrow, title, lede, image, alt }: PageHeroProps) {
  return (
    <section data-nav="dark" className="relative flex min-h-[68vh] items-end overflow-hidden">
      <Image
        src={image}
        alt={alt}
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/70 to-black/55" />
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pt-36 pb-16 text-cream">
        <p className="eyebrow text-gold-bright">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl font-serif text-5xl leading-[1.08] md:text-6xl">{title}</h1>
        {lede ? <p className="mt-5 max-w-xl text-lg leading-8 text-cream/85">{lede}</p> : null}
      </div>
    </section>
  );
}
