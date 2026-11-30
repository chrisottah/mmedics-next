"use client";
import { useState } from "react";
import { useRequireUser, useStore, ADMIN_EMAIL, ADMIN_PASSWORD } from "@/lib/store";
import { books, money } from "@/lib/data";

export default function Admin() {
  const { user } = useRequireUser();
  const { isAdmin, stats, codes, orders, createCode } = useStore();
  const [slug, setSlug] = useState(books[0].slug);
  if (!user) return null;

  if (!isAdmin)
    return (
      <section className="mx-auto max-w-xl px-6 pb-28 pt-40">
        <h1 className="font-serif text-4xl text-navy">Admin area</h1>
        <p className="mt-4 text-text/75">This area is for the site team. Prototype admin sign-in: {ADMIN_EMAIL} with password {ADMIN_PASSWORD}.</p>
      </section>
    );

  const s = stats!;
  const facts: [string, string][] = [
    ["Readers", String(s.readers)], ["Workbooks started", String(s.workbooksStarted)],
    ["Chapters completed", String(s.chaptersDone)], ["Orders", String(s.orders)], ["Revenue", money(s.revenue)],
  ];
  const title = (sl: string) => books.find((b) => b.slug === sl)?.title ?? sl;

  return (
    <section className="mx-auto max-w-6xl px-6 pb-28 pt-40">
      <h1 className="font-serif text-5xl font-light text-navy">Admin</h1>
      <p className="mt-3 max-w-xl text-text/70">Counts only. Readers&rsquo; reflections and answers are private and cannot be opened from here.</p>

      <dl className="mt-12 grid grid-cols-2 gap-8 border-y border-navy/15 py-8 md:grid-cols-5">
        {facts.map(([k, v]) => <div key={k}><dd className="font-serif text-4xl text-navy">{v}</dd><dt className="mt-1 text-sm text-text/60">{k}</dt></div>)}
      </dl>

      <h2 className="mt-16 font-serif text-3xl text-navy">Access codes</h2>
      <form onSubmit={(e) => { e.preventDefault(); createCode(slug); }} className="mt-6 flex flex-wrap items-end gap-4">
        <div><label htmlFor="book" className="block text-sm text-navy">Workbook</label>
          <select id="book" value={slug} onChange={(e) => setSlug(e.target.value)} className="mt-2 border border-navy/20 bg-white px-4 py-3 text-sm">
            {books.map((b) => <option key={b.slug} value={b.slug}>{b.title}</option>)}
          </select></div>
        <button className="bg-navy px-6 py-3 text-sm font-semibold text-paper transition-colors hover:bg-deep">Generate code</button>
      </form>
      <ul className="mt-6 divide-y divide-navy/15 border-y border-navy/15">
        {codes.map((c) => (
          <li key={c.code} className="flex flex-wrap items-center gap-4 py-4 text-sm">
            <code className="w-52 text-navy">{c.code}</code><span className="flex-1 text-text/70">{title(c.slug)}</span>
            <span className={c.used ? "text-text/50" : "text-gold-deep"}>{c.used ? "Used" : "Available"}</span>
          </li>
        ))}
      </ul>

      <h2 className="mt-16 font-serif text-3xl text-navy">Recent orders</h2>
      {orders.length === 0 ? <p className="mt-6 text-text/70">No orders yet. Place a demo order from the basket to see it here.</p> : (
        <ul className="mt-6 divide-y divide-navy/15 border-y border-navy/15">
          {orders.map((o) => (
            <li key={o.id} className="flex flex-wrap items-center gap-4 py-4 text-sm">
              <code className="w-40 text-navy">{o.id}</code><span className="flex-1 text-text/70">{o.email}, {o.items.map(title).join(", ")}</span>
              <span className="text-navy">{money(o.total)}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
