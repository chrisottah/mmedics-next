import Link from "next/link";
import { notFound } from "next/navigation";
import Book3D from "@/components/Book3D";
import { ministers, books, events } from "@/lib/data";

export function generateStaticParams() {
  return ministers.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const m = ministers.find((x) => x.slug === slug);
  return { title: m ? `${m.name} | The Mystic Medics` : "Minister" };
}

export default async function Minister({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const m = ministers.find((x) => x.slug === slug);
  if (!m) notFound();
  const mine = books.filter((b) => b.author === m.slug);
  const upcoming = events.filter((e) => e.who === m.short);
  const other = ministers.find((x) => x.slug !== m.slug)!;
  const dark = m.slug === "dr-val";

  return (
    <>
      <section className="bg-gradient-to-b from-paper to-sand pb-20 pt-40">
        <div className="mx-auto grid max-w-6xl items-end gap-12 px-6 md:grid-cols-[1.2fr_1fr]">
          <div>
            <h1 className="font-serif text-5xl font-light leading-[1.02] text-navy md:text-7xl">{m.name}</h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-text/75">{m.tagline}</p>
          </div>
          <div className={`relative aspect-[4/5] w-full max-w-sm overflow-hidden md:justify-self-end ${dark ? "bg-navy" : "bg-sand ring-1 ring-navy/10"}`}>
            <span aria-hidden className={`absolute inset-0 flex items-center justify-center font-serif text-[14rem] leading-none ${dark ? "text-paper/10" : "text-navy/10"}`}>{m.initial}</span>
            <span className={`absolute bottom-4 left-4 text-xs ${dark ? "text-paper/60" : "text-navy/50"}`}>Portrait to follow</span>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-16 px-6 py-24 md:grid-cols-[1fr_2fr]">
        <div>
          <h2 className="font-serif text-2xl text-navy">Ministry focus</h2>
          <ul className="mt-6 border-t border-navy/15">
            {m.focus.map((f) => (
              <li key={f} className="border-b border-navy/15 py-3 text-text/80">{f}</li>
            ))}
          </ul>
        </div>
        <div className="max-w-2xl space-y-6 text-lg leading-relaxed text-text/80">
          <h2 className="font-serif text-4xl leading-tight text-navy">Biography</h2>
          {m.bio.map((p) => <p key={p}>{p}</p>)}
        </div>
      </section>

      {mine.length > 0 && (
        <section className="bg-sand py-24">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="font-serif text-4xl text-navy">Books by {m.short}</h2>
            <div className="mt-14 grid gap-16 md:grid-cols-2">
              {mine.map((b) => (
                <div key={b.slug} className="flex flex-col items-start gap-8 sm:flex-row sm:items-center">
                  <Book3D title={b.title} author={b.authorName} from={b.from} to={b.to} className="w-44 shrink-0" />
                  <div>
                    <h3 className="font-serif text-2xl text-navy">{b.title}</h3>
                    <p className="mt-3 text-text/75">{b.blurb}</p>
                    <Link href={`/books/${b.slug}`} className="mt-5 inline-block border-b border-gold pb-1 text-sm text-navy">Book and workbook</Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="mx-auto max-w-6xl px-6 py-24">
        {upcoming.length > 0 && (
          <>
            <h2 className="font-serif text-4xl text-navy">Coming up with {m.short}</h2>
            <ul className="mt-8 divide-y divide-navy/15 border-y border-navy/15">
              {upcoming.map((e) => (
                <li key={e.title} className="flex items-center gap-6 py-6">
                  <div className="w-16 font-serif text-navy"><span className="block text-3xl">{e.day}</span><span className="text-sm text-gold-deep">{e.month}</span></div>
                  <div><p className="font-medium text-navy">{e.title}</p><p className="text-sm text-text/60">{e.where}</p></div>
                </li>
              ))}
            </ul>
          </>
        )}
        <div className="mt-16 flex flex-wrap items-center justify-between gap-6 bg-navy p-10 text-paper">
          <div>
            <h2 className="font-serif text-3xl">Invite {m.short} to speak</h2>
            <p className="mt-2 text-paper/70">For conferences, retreats and ministry events.</p>
          </div>
          <Link href="/contact" className="bg-gold px-7 py-3.5 text-sm font-semibold text-deep transition-colors hover:bg-paper">Send an invitation</Link>
        </div>
        <p className="mt-10 text-sm text-text/70">Also meet <Link href={`/ministers/${other.slug}`} className="border-b border-gold pb-0.5 text-navy">{other.name}</Link></p>
      </section>
    </>
  );
}
