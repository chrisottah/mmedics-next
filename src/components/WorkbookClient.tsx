"use client";
import Link from "next/link";
import { useState } from "react";
import Progress from "@/components/Progress";
import { useRequireUser, useStore } from "@/lib/store";
import { books, chapters } from "@/lib/data";

export default function WorkbookClient({ slug }: { slug: string }) {
  const { user } = useRequireUser();
  const { saveAnswer, toggleChapter } = useStore();
  const [active, setActive] = useState(1);
  const [saved, setSaved] = useState(false);

  const book = books.find((b) => b.slug === slug);
  if (!user) return null;
  if (!book || !user.owned.includes(slug))
    return (
      <section className="mx-auto max-w-xl px-6 pb-28 pt-40">
        <h1 className="font-serif text-4xl text-navy">This workbook is not in your library</h1>
        <p className="mt-4 text-text/75">Add the book to your library first, then come back.</p>
        <Link href="/account" className="mt-8 inline-block bg-navy px-6 py-3 text-sm font-semibold text-paper">Go to my library</Link>
      </section>
    );

  const p = user.progress[slug] ?? { done: [], answers: {} };
  const ch = chapters.find((c) => c.n === active)!;
  const scale = Number(p.answers[`${active}:scale`] ?? 0);
  const isDone = p.done.includes(active);

  return (
    <section className="mx-auto max-w-6xl px-6 pb-28 pt-36">
      <Link href="/account" className="text-sm text-gold-deep">Back to my library</Link>
      <h1 className="mt-2 font-serif text-4xl text-navy md:text-5xl">{book.title}: workbook</h1>
      <div className="mt-6 max-w-md">
        <div className="mb-2 text-sm text-text/70">{p.done.length} of {chapters.length} chapters complete</div>
        <Progress value={(p.done.length / chapters.length) * 100} />
      </div>

      <div className="mt-12 grid gap-12 md:grid-cols-[1fr_2fr]">
        <ul className="border-t border-navy/15 self-start">
          {chapters.map((c) => (
            <li key={c.n}>
              <button onClick={() => { setActive(c.n); setSaved(false); }} aria-current={active === c.n}
                className={`flex w-full items-center gap-4 border-b border-navy/15 py-3 text-left text-sm transition-colors ${active === c.n ? "font-medium text-navy" : "text-text/70 hover:text-navy"}`}>
                <span className="w-5 text-gold-deep">{p.done.includes(c.n) ? "✓" : c.n}</span>Chapter {c.n}: {c.title}
              </button>
            </li>
          ))}
        </ul>

        <div key={active} className="bg-white p-8 ring-1 ring-navy/10">
          <h2 className="font-serif text-3xl text-navy">Chapter {ch.n}: {ch.title}</h2>
          <label htmlFor="reflection" className="mt-8 block text-sm text-navy">[Placeholder] Reflection question for this chapter</label>
          <textarea id="reflection" rows={6} defaultValue={p.answers[`${active}:reflection`] ?? ""}
            onChange={() => setSaved(false)}
            onBlur={async (e) => { await saveAnswer(slug, `${active}:reflection`, e.target.value); setSaved(true); }}
            className="mt-2 w-full border border-navy/20 p-3 text-sm focus:border-gold-deep focus:outline-none" placeholder="Write your reflection. It saves when you click away." />
          <p aria-live="polite" className="mt-1 h-5 text-xs text-text/50">{saved ? "Saved" : ""}</p>

          <fieldset className="mt-6">
            <legend className="text-sm text-navy">[Placeholder] How strongly does this apply to you right now?</legend>
            <div className="mt-3 flex gap-2">
              {[1, 2, 3, 4, 5].map((n) => (
                <button key={n} onClick={() => saveAnswer(slug, `${active}:scale`, String(n))} aria-pressed={scale === n}
                  className={`h-11 w-11 border text-sm transition-colors ${scale === n ? "border-navy bg-navy text-paper" : "border-navy/25 text-navy hover:border-navy"}`}>{n}</button>
              ))}
            </div>
            <p className="mt-2 text-xs text-text/50">1 is not at all, 5 is very strongly</p>
          </fieldset>

          <button onClick={() => toggleChapter(slug, active)}
            className={`mt-8 px-6 py-3 text-sm font-semibold transition-colors ${isDone ? "border border-navy/30 text-navy hover:border-navy" : "bg-navy text-paper hover:bg-deep"}`}>
            {isDone ? "Mark chapter as not complete" : "Mark chapter complete"}
          </button>
          <p className="mt-6 text-xs text-text/50">Reflections are for your own growth and are not medical advice.</p>
        </div>
      </div>
    </section>
  );
}
