import Link from "next/link";
import PageHero from "@/components/PageHero";
import { ministers } from "@/lib/data";

export const metadata = { title: "Ministers | The Mystic Medics" };

export default function Ministers() {
  return (
    <>
      <PageHero title="Dr Val Oje and Dr Uzo Oje" lead="Physicians by training, ministers by calling. Each has a distinct voice and ministry, and they share one purpose." />
      <section className="mx-auto grid max-w-6xl gap-8 px-6 py-24 md:grid-cols-2">
        {ministers.map((m, i) => (
          <Link key={m.slug} href={`/ministers/${m.slug}`}
            className={`group relative flex min-h-[26rem] flex-col justify-end overflow-hidden p-8 md:p-10 ${i === 0 ? "bg-navy text-paper" : "bg-sand text-navy md:mt-16"}`}>
            <span aria-hidden className="absolute right-6 top-2 font-serif text-[14rem] leading-none opacity-[0.07] transition-transform duration-700 group-hover:scale-105">{m.initial}</span>
            <h2 className="font-serif text-4xl">{m.name}</h2>
            <p className="mt-3 max-w-sm opacity-80">{m.role}</p>
            <span className="mt-8 w-fit border-b border-gold pb-1 text-sm">Read the full profile</span>
          </Link>
        ))}
      </section>
    </>
  );
}
