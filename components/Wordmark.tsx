import Image from "next/image";
import Link from "next/link";

export function Wordmark({ className = "h-[68px]" }: { className?: string }) {
  return (
    <Link href="/" className="inline-flex shrink-0" aria-label="Upul's International home">
      <Image
        src="/images/logo.png"
        alt=""
        width={692}
        height={687}
        priority
        className={`w-auto ${className}`}
      />
    </Link>
  );
}
