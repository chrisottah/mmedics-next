import Link from "next/link";
import PageHero from "@/components/PageHero";
import Book3D from "@/components/Book3D";
import { books, formats } from "@/lib/data";

export const metadata = { title: "Books and workbooks | The Mystic Medics" };

export default function Books() {
  return (
    <>
      <PageHero title="Books and workbooks" lead="Teaching you can read once and work through slowly. Each book has a workbook that follows it chapter by chapter." />
      <section className="mx-auto grid max-w-6xl gap-20 px-6 py-24 md:grid-cols-2">
        {books.map((b) => (
          <div key={b.slug} className="flex flex-col items-start gap-8 sm:flex-row sm:items-center">
            <Book3D title={b.title} author={b.authorName} from={b.from} to={b.to} className="w-48 shrink-0" />
            <div>
              <p className="text-sm text-gold-deep">{b.authorName}</p>
              <h2 className="mt-1 font-serif text-3xl text-navy">{b.title}</h2>
              <p className="mt-3 text-text/75">{b.blurb}</p>
              <Link href={`/books/${b.slug}`} className="mt-5 inline-block bg-navy px-6 py-3 text-sm font-semibold text-paper transition-colors hover:bg-deep">View book and workbook</Link>
            </div>
          </div>
        ))}
      </section>
      <section className="bg-sand py-24">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="font-serif text-4xl text-navy">Read it your way</h2>
          <dl className="mt-10 grid gap-10 md:grid-cols-3">
            {formats.map((f) => (
              <div key={f.name} className="border-t border-navy/20 pt-5"><dt className="font-serif text-2xl text-navy">{f.name}</dt><dd className="mt-2 text-text/75">{f.text}</dd></div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
