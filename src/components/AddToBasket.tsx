"use client";
import Link from "next/link";
import { useStore } from "@/lib/store";
import { money, prices } from "@/lib/data";

export default function AddToBasket({ slug }: { slug: string }) {
  const { basket, user, addToBasket } = useStore();
  if (user?.owned.includes(slug)) return <span className="px-2 py-3.5 text-sm text-gold-deep">In your library</span>;
  if (basket.includes(slug)) return <Link href="/basket" className="bg-navy px-7 py-3.5 text-sm font-semibold text-paper transition-colors hover:bg-deep">View basket</Link>;
  return <button onClick={() => addToBasket(slug)} className="bg-navy px-7 py-3.5 text-sm font-semibold text-paper transition-colors hover:bg-deep">Add to basket, {money(prices[slug] ?? 0)}</button>;
}
