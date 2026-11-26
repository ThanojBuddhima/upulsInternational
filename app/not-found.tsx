import { Pill } from "@/components/Pill";

export default function NotFound() {
  return (
    <section data-nav="dark" className="flex min-h-svh flex-col items-center justify-center bg-[#00001a] px-6 text-center text-cream">
      <p className="eyebrow text-gold-bright">The house</p>
      <h1 className="mt-4 font-serif text-5xl">This page is not on the bench.</h1>
      <p className="mt-4 max-w-md text-cream/75">The address does not match a page of the house.</p>
      <div className="mt-8">
        <Pill href="/" tone="bright">
          Return home
        </Pill>
      </div>
    </section>
  );
}
