"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { looks } from "@/content/home";

export function Looks() {
  const [open, setOpen] = useState<number | null>(null);
  const current = open === null ? null : looks[open];

  useEffect(() => {
    if (open === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <section data-nav="light" className="bg-paper px-6 py-20 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <p className="eyebrow text-center text-gold">Selected looks</p>
        <h2 className="mt-4 text-center font-serif text-4xl md:text-5xl">Expressions of individuality</h2>
        <p className="mx-auto mt-5 max-w-2xl text-center leading-7 text-muted">
          These photographs are editorial studies, made for the site until the house supplies
          pictures of its own work. They are not client commissions.
        </p>
        <ul className="mt-10 grid grid-cols-2 md:grid-cols-3">
          {looks.map((item, index) => (
            <li key={item.src}>
              <button
                type="button"
                className="group relative block h-56 w-full overflow-hidden sm:h-72"
                onClick={() => setOpen(index)}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-cover grayscale-[60%] transition duration-700 ease-out group-hover:scale-[1.04] group-hover:grayscale-0"
                  sizes="(min-width: 768px) 30vw, 50vw"
                />
                <span className="sr-only">Open photograph</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      {current ? (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#00001a]/90 p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Photograph"
        >
          <button
            type="button"
            className="absolute inset-0 cursor-default"
            aria-label="Close photograph"
            onClick={() => setOpen(null)}
          />
          <figure className="relative z-10 w-full max-w-4xl">
            <div className="relative h-[70vh]">
              <Image src={current.src} alt={current.alt} fill className="object-contain" sizes="90vw" />
            </div>
            <figcaption className="mt-4 text-center text-sm text-cream/80">{current.alt}</figcaption>
          </figure>
        </div>
      ) : null}
    </section>
  );
}
