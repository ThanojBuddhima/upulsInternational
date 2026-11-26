import Link from "next/link";
import { contactDetails, footerColumns, site } from "@/content/site";
import { Wordmark } from "@/components/Wordmark";

const socials = [
  { label: "Instagram", href: contactDetails.instagram },
  { label: "Facebook", href: contactDetails.facebook },
  { label: "YouTube", href: contactDetails.youtube },
].filter((item) => item.href);

export function Footer() {
  return (
    <footer data-nav="dark" className="bg-[#00001a] text-cream">
      <div className="mx-auto grid max-w-6xl gap-12 border-t border-white/10 px-6 py-16 lg:grid-cols-[1.1fr_2fr]">
        <div>
          <Wordmark className="h-28" />
          <p className="mt-6 max-w-sm text-sm leading-7 text-cream/80">{site.description}</p>
          <p className="mt-4 max-w-sm text-sm leading-7 text-cream/70">{site.visit}</p>
          <p className="mt-6 text-[11px] tracking-[0.18em] text-gold uppercase">{site.closing}</p>
          {socials.length > 0 ? (
            <ul className="mt-4 flex flex-wrap gap-4">
              {socials.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-sm text-cream/80 transition-colors duration-300 hover:text-gold-bright"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-5">
          {footerColumns.map((column) => (
            <div key={column.title}>
              <h2 className="text-[11px] font-semibold tracking-[0.18em] text-gold uppercase">
                {column.title}
              </h2>
              <ul className="mt-4 space-y-2">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-cream/80 transition-colors duration-300 hover:text-gold-bright"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-white/10 px-6 py-6 text-center text-xs tracking-wide text-cream/60">
        © 2026 {site.name}. All rights reserved.
      </div>
    </footer>
  );
}
