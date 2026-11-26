import Link from "next/link";

type PillProps = {
  href: string;
  children: React.ReactNode;
  tone?: "gold" | "bright" | "light" | "line";
  className?: string;
};

const brown =
  "bg-[#b7953f] text-white transition-[filter,color,background-color] duration-300 hover:brightness-95";

const tones = {
  gold: brown,
  bright: brown,
  light: "bg-cream text-ink transition-colors duration-300 hover:bg-white",
  line: "border border-cream/40 text-cream transition-colors duration-300 hover:border-cream hover:bg-white/10",
};

export function Pill({ href, children, tone = "gold", className = "" }: PillProps) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center px-5 py-2.5 text-[12px] font-semibold tracking-[0.16em] uppercase ${tones[tone]} ${className}`}
    >
      {children}
    </Link>
  );
}
