import Link from "next/link";
import PageHero from "@/components/PageHero";
import { events } from "@/lib/data";

export const metadata = { title: "Events | The Mystic Medics" };

export default function Events() {
  return (
    <>
      <PageHero title="Events" lead="Conferences, retreats and online programmes with Dr Val, Dr Uzo and SWAT." />
      <section className="mx-auto max-w-6xl px-6 py-24">
        <ul className="divide-y divide-navy/15 border-y border-navy/15">
          {events.map((e) => (
            <li key={e.title} className="flex items-center gap-6 py-7">
              <div className="w-16 font-serif text-navy"><span className="block text-3xl">{e.day}</span><span className="text-sm text-gold-deep">{e.month}</span></div>
              <div className="flex-1"><p className="font-medium text-navy">{e.title}</p><p className="text-sm text-text/60">{e.where}</p></div>
              <span className="text-sm text-navy/70">{e.who}</span>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-text/75">Want Dr Val or Dr Uzo at your event? <Link href="/contact" className="border-b border-gold pb-0.5 text-navy">Send an invitation</Link>.</p>
      </section>
    </>
  );
}
