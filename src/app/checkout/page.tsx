"use client";
import Link from "next/link";
import { useState } from "react";
import { useRequireUser, useStore } from "@/lib/store";
import { books, money, prices } from "@/lib/data";

export default function Checkout() {
  const { user } = useRequireUser();
  const { basket, checkout } = useStore();
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const [items] = useState(() => basket);
  if (!user) return null;

  const list = books.filter((b) => (done ? items : basket).includes(b.slug));
  const total = list.reduce((n, b) => n + (prices[b.slug] ?? 0), 0);

  if (done)
    return (
      <section className="mx-auto max-w-xl px-6 pb-28 pt-40">
        <h1 className="font-serif text-5xl font-light text-navy">Thank you</h1>
        <p className="mt-4 text-text/75">Your order is complete and your workbook is ready. This was a demo order: no payment was taken.</p>
        <Link href="/account" className="mt-8 inline-block bg-navy px-7 py-3.5 text-sm font-semibold text-paper transition-colors hover:bg-deep">Go to my library</Link>
      </section>
    );

  return (
    <section className="mx-auto max-w-3xl px-6 pb-28 pt-40">
      <h1 className="font-serif text-5xl font-light text-navy">Checkout</h1>
      {list.length === 0 ? (
        <p className="mt-8 text-text/75">Your basket is empty. <Link href="/books" className="border-b border-gold pb-0.5 text-navy">Browse books</Link></p>
      ) : (
        <>
          <ul className="mt-10 divide-y divide-navy/15 border-y border-navy/15">
            {list.map((b) => <li key={b.slug} className="flex justify-between py-5"><span className="text-navy">{b.title}</span><span>{money(prices[b.slug] ?? 0)}</span></li>)}
          </ul>
          <div className="mt-6 flex justify-between"><span className="text-text/70">Total</span><span className="font-serif text-3xl text-navy">{money(total)}</span></div>
          <p className="mt-10 border-l-2 border-gold-deep pl-4 text-sm text-text/70">Payment is a placeholder. When the backend is ready, this step hands over to a hosted payment page. No card details are collected here.</p>
          {error && <p role="alert" className="mt-4 text-sm text-red-800">{error}</p>}
          <button onClick={async () => { const e = await checkout(); if (e) setError(e); else setDone(true); }}
            className="mt-8 bg-navy px-8 py-4 text-sm font-semibold text-paper transition-colors hover:bg-deep">Place demo order</button>
        </>
      )}
    </section>
  );
}
