import Link from "next/link";
import { Shell } from "@/components/sections";
import { worlds } from "@/lib/site";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <Shell>
      <section className="sheet mx-2 mt-2 flex min-h-[calc(80*var(--svh))] flex-col items-center justify-center px-6 py-32 text-center md:mx-3">
        <p className="display text-[clamp(5rem,min(calc(14*var(--vw)),calc(22*var(--vh))),11rem)] leading-none text-black/10">404</p>
        <h1 className="display mt-4 text-[clamp(2rem,min(calc(4*var(--vw)),calc(6.4*var(--vh))),3.2rem)]">This page moved or never existed</h1>
        <p className="mt-4 max-w-md text-[15px] text-[var(--muted)]">Try one of these instead.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          <Link href="/" className="rounded-full bg-[#0b0b0b] px-5 py-3 text-[14px] font-medium text-white">Home</Link>
          {worlds.map((w) => (
            <Link key={w.href} href={w.href} className="rounded-full px-5 py-3 text-[14px] font-medium ring-1 ring-black/15 transition-colors hover:bg-black/[0.04]">{w.label}</Link>
          ))}
        </div>
      </section>
    </Shell>
  );
}
