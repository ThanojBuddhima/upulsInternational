"use client";

import { useState } from "react";
import { decades } from "@/content/history";

export function Timeline() {
  const [active, setActive] = useState<string>(decades[0].id);
  const decade = decades.find((item) => item.id === active) ?? decades[0];

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Decades">
        {decades.map((item) => {
          const selected = item.id === active;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActive(item.id)}
              className={`px-4 py-2 text-xs font-semibold tracking-[0.14em] uppercase transition-colors duration-300 ${
                selected ? "bg-ink text-cream" : "bg-white text-ink hover:bg-gold-bright"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
      <div role="tabpanel" className="mt-8 border-t border-ink/10">
        <ul>
          {decade.entries.map((entry) => (
            <li key={entry.year} className="grid gap-3 border-b border-ink/10 py-6 sm:grid-cols-[120px_1fr]">
              <p className="font-serif text-3xl text-gold">{entry.year}</p>
              <div>
                <h3 className="font-serif text-2xl">{entry.title}</h3>
                <p className="mt-2 max-w-2xl text-sm leading-7 text-ink/75">{entry.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
