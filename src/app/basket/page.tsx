"use client";
import Link from "next/link";
import { useStore } from "@/lib/store";
import { books, money, prices } from "@/lib/data";

export default function Basket() {
  const { basket, removeFromBasket } = useStore();
  const items = books.filter((b) => basket.includes(b.slug));
  const total = items.reduce((n, b) => n + (prices[b.slug] ?? 0), 0);
  return (
    <section className="mx-auto max-w-3xl px-6 pb-28 pt-40">
      <h1 className="font-serif text-5xl font-light text-navy">Your basket</h1>
      {items.length === 0 ? (
        <p className="mt-8 text-text/75">Your basket is empty. <Link href="/books" className="border-b border-gold pb-0.5 text-navy">Browse books and workbooks</Link></p>
      ) : (
        <>
          <ul className="mt-10 divide-y divide-navy/15 border-y border-navy/15">
            {items.map((b) => (
              <li key={b.slug} className="flex items-center gap-6 py-6">
                <div className="flex-1"><p className="font-serif text-2xl text-navy">{b.title}</p><p className="text-sm text-text/60">{b.authorName}, book and online workbook</p></div>
                <span className="text-navy">{money(prices[b.slug] ?? 0)}</span>
                <button onClick={() => removeFromBasket(b.slug)} className="text-sm text-text/60 underline hover:text-navy">Remove</button>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex items-center justify-between"><span className="text-text/70">Total</span><span className="font-serif text-3xl text-navy">{money(total)}</span></div>
          <Link href="/checkout" className="mt-8 inline-block bg-navy px-8 py-4 text-sm font-semibold text-paper transition-colors hover:bg-deep">Go to checkout</Link>
        </>
      )}
    </section>
  );
}
