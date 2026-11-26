"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { menu } from "@/content/site";
import { Pill } from "@/components/Pill";
import { Wordmark } from "@/components/Wordmark";

export function Header() {
  const pathname = usePathname();
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const [onLight, setOnLight] = useState(false);
  const open = menuPath === pathname;

  useEffect(() => {
    const read = () => {
      const mark = 40;
      const zones = document.querySelectorAll<HTMLElement>("[data-nav]");
      let light = false;
      for (const zone of zones) {
        const box = zone.getBoundingClientRect();
        if (box.top <= mark && box.bottom >= mark) {
          light = zone.dataset.nav === "light";
          break;
        }
      }
      setOnLight(light);
    };
    read();
    window.addEventListener("scroll", read, { passive: true });
    window.addEventListener("resize", read);
    return () => {
      window.removeEventListener("scroll", read);
      window.removeEventListener("resize", read);
    };
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuPath(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
    <header
      className={`fixed top-0 right-0 left-0 z-50 ${
        open ? (onLight ? "bg-white" : "bg-[#00001a]") : "bg-transparent"
      }`}
    >
      <div className="relative flex h-[78px] items-center justify-end px-4 sm:px-6 lg:px-8">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <Wordmark />
        </div>
        <div className="flex items-center gap-3 sm:gap-4">
          <Link
            href="/contact"
            className={`hidden items-center justify-center px-5 py-2.5 text-[12px] font-semibold tracking-[0.16em] uppercase sm:inline-flex ${
              onLight
                ? "bg-[#b7953f] text-white transition-[filter,color,background-color] duration-300 hover:brightness-95"
                : "bg-white text-ink transition-[filter] duration-300 hover:brightness-95"
            }`}
          >
            Book a Consultation
          </Link>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center transition-colors duration-300"
            style={{ color: onLight ? "#b7953f" : "#ffffff" }}
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setMenuPath(open ? null : pathname)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            {open ? (
              <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </header>

      {open ? (
        <nav
          id="site-menu"
          className={`fixed inset-0 top-[78px] z-[45] overflow-y-auto ${
            onLight ? "bg-white text-ink" : "bg-[#00001a] text-cream"
          }`}
          aria-label="Primary"
        >
          <div className="mx-auto flex min-h-full w-full max-w-3xl flex-col justify-center px-6 py-12">
            <ul className="space-y-8">
              {menu.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className={`text-sm font-medium tracking-[0.16em] uppercase ${
                      onLight ? "hover:text-[#b7953f]" : "hover:text-gold-bright"
                    }`}
                  >
                    {item.label}
                  </Link>
                  {item.children ? (
                    <ul
                      className={`mt-4 space-y-2 border-l pl-4 ${
                        onLight ? "border-ink/15" : "border-white/15"
                      }`}
                    >
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            className={`text-[13px] ${
                              onLight
                                ? "text-ink/70 hover:text-ink"
                                : "text-cream/80 hover:text-cream"
                            }`}
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              ))}
            </ul>
            <div className="mt-10">
              <Pill href="/contact" tone="bright">
                Book a Consultation
              </Pill>
            </div>
          </div>
        </nav>
      ) : null}
    </>
  );
}
