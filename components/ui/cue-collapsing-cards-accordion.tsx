"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

/**
 * Horizontal accordion. Hovering or focusing a card expands it; the others
 * collapse to a vertical wordmark. Fonts, colour, and square corners come
 * from the page, not from this file.
 */

export type CollapsingCardItem = {
  title: string;
  summary: string;
  image: string;
  alt: string;
  links: { label: string; href: string }[];
};

export default function CollapsingCards({ items }: { items: CollapsingCardItem[] }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const total = String(items.length).padStart(2, "0");

  return (
    <div className="flex h-[520px] gap-2.5 max-md:h-[680px] max-md:flex-col">
      {items.map((card, index) => {
        const active = activeIdx === index;
        const number = String(index + 1).padStart(2, "0");

        return (
          <article
            key={card.title}
            className={`group relative min-h-0 min-w-0 overflow-hidden transition-[flex] duration-700 ease-[cubic-bezier(0.2,1,0.3,1)] motion-reduce:transition-none ${
              active ? "flex-[2.6]" : "flex-[0.7]"
            }`}
            onMouseEnter={() => setActiveIdx(index)}
            onFocus={() => setActiveIdx(index)}
            onClick={() => setActiveIdx(index)}
          >
            <Image
              src={card.image}
              alt={active ? card.alt : ""}
              fill
              className={`object-cover transition duration-700 ease-[cubic-bezier(0.2,1,0.3,1)] motion-reduce:transition-none ${
                active ? "scale-100 grayscale-0" : "scale-[1.04] grayscale-[60%]"
              }`}
              sizes="(min-width: 768px) 40vw, 100vw"
            />
            <div
              className={`pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-black/40 transition-opacity duration-700 ${
                active ? "opacity-100" : "opacity-80"
              }`}
            />

            <p
              className={`absolute bottom-5 left-5 z-10 text-[13px] font-medium tracking-[0.12em] text-cream/85 uppercase transition-opacity duration-300 max-md:[writing-mode:horizontal-tb] max-md:rotate-0 md:[writing-mode:vertical-rl] md:rotate-180 ${
                active ? "pointer-events-none opacity-0" : "opacity-100"
              }`}
            >
              {card.title}
            </p>

            <div
              inert={active ? undefined : true}
              className={`relative z-10 flex h-full flex-col p-5 text-cream transition duration-500 ${
                active ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
            >
              <p className="text-[11px] font-medium tracking-[0.14em] text-cream/70 uppercase">
                {number} / {total}
              </p>
              <div className="mt-auto">
                <h3 className="font-serif text-2xl md:text-3xl">{card.title}</h3>
                <p className="mt-3 max-w-md text-sm leading-6 text-cream/90">{card.summary}</p>
                <ul className="mt-4 max-w-sm border-t border-white/35">
                  {card.links.map((link) => (
                    <li key={link.href + link.label} className="border-b border-white/35">
                      <Link
                        href={link.href}
                        className="group/link flex items-center justify-between gap-3 py-2.5 text-sm transition-colors duration-300 hover:text-gold-bright"
                        onClick={(event) => event.stopPropagation()}
                      >
                        {link.label}
                        <span
                          aria-hidden="true"
                          className="transition-transform duration-300 group-hover/link:translate-x-1"
                        >
                          →
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
