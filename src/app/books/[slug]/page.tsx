import Link from "next/link";
import { notFound } from "next/navigation";
import Book3D from "@/components/Book3D";
import WorkbookPreview from "@/components/WorkbookPreview";
import AddToBasket from "@/components/AddToBasket";
import { books, formats, learnPoints } from "@/lib/data";

export function generateStaticParams() {
  return books.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const b = books.find((x) => x.slug === slug);
  return { title: b ? `${b.title} | The Mystic Medics` : "Book" };
}

export default async function Book({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const b = books.find((x) => x.slug === slug);
  if (!b) notFound();

  return (
    <>
      <section className="bg-gradient-to-b from-paper to-sand pb-24 pt-40">
        <div className="mx-auto grid max-w-6xl items-center gap-16 px-6 md:grid-cols-[1.2fr_1fr]">
          <div>
            <Link href={`/ministers/${b.author}`} className="text-sm text-gold-deep">{b.authorName}</Link>
            <h1 className="mt-2 font-serif text-5xl font-light leading-[1.02] text-navy md:text-7xl">{b.title}</h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-text/75">{b.blurb}</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <AddToBasket slug={b.slug} />
              <a href="#workbook" className="border border-navy/30 px-7 py-3.5 text-sm text-navy transition-colors hover:border-navy">Try the workbook</a>
              <Link href={`/workbook/${b.slug}`} className="border border-navy/30 px-7 py-3.5 text-sm text-navy transition-colors hover:border-navy">Open my workbook</Link>
            </div>
          </div>
          <div className="flex justify-center md:justify-end"><Book3D title={b.title} author={b.authorName} from={b.from} to={b.to} className="w-64 sm:w-72" /></div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-16 px-6 py-24 md:grid-cols-2">
        <div>
          <h2 className="font-serif text-3xl text-navy">What you will learn</h2>
          <ul className="mt-6 border-t border-navy/15">
            {learnPoints.map((p) => <li key={p} className="border-b border-navy/15 py-4 text-text/80">{p}</li>)}
          </ul>
        </div>
        <div>
          <h2 className="font-serif text-3xl text-navy">Ways to read</h2>
          <dl className="mt-6 space-y-6">
            {formats.map((f) => <div key={f.name}><dt className="font-serif text-xl text-navy">{f.name}</dt><dd className="mt-1 text-text/75">{f.text}</dd></div>)}
          </dl>
        </div>
      </section>

      <section id="workbook" className="scroll-mt-24 bg-sand py-24">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="font-serif text-4xl text-navy">Try the workbook</h2>
          <p className="mb-12 mt-4 max-w-xl text-text/75">A preview of the online workbook. Answers here are reflection tools for your own growth, not medical advice.</p>
          <WorkbookPreview />
        </div>
      </section>
    </>
  );
}
