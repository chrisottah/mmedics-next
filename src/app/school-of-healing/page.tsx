import Link from "next/link";
import PageHero from "@/components/PageHero";
import { modules } from "@/lib/data";

export const metadata = { title: "School of Healing | The Mystic Medics" };

export default function School() {
  return (
    <>
      <PageHero title="School of Healing" lead="Structured teaching and training for people called to a deeper walk in healing ministry." />
      <section className="mx-auto grid max-w-6xl gap-16 px-6 py-24 md:grid-cols-[1fr_2fr]">
        <div>
          <h2 className="font-serif text-3xl text-navy">The programme</h2>
          <p className="mt-4 text-text/75">[Placeholder] Who the school is for, how long it runs, whether it is online or in person, and what it costs.</p>
          <Link href="/contact" className="mt-8 inline-block bg-navy px-7 py-3.5 text-sm font-semibold text-paper transition-colors hover:bg-deep">Ask about enrolment</Link>
        </div>
        <ol className="border-t border-navy/15">
          {modules.map((m, i) => (
            <li key={i} className="flex gap-6 border-b border-navy/15 py-6">
              <span className="font-serif text-3xl text-gold-deep">{i + 1}</span>
              <div><h3 className="font-serif text-2xl text-navy">{m.title}</h3><p className="mt-2 text-text/75">{m.text}</p></div>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
