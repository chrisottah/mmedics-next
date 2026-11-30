"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { nav } from "@/lib/data";
import { useStore } from "@/lib/store";

export default function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const { user, basket } = useStore();

  useEffect(() => {
    const f = () => setSolid(window.scrollY > 24);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${solid || open ? "bg-paper/90 backdrop-blur-md shadow-[0_1px_0_rgba(16,35,61,0.08)]" : "bg-transparent"}`}>
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="font-serif text-xl text-navy">The Mystic Medics</Link>

        <nav className="hidden items-center md:flex" aria-label="Main">
          {nav.map((n) => (
            <div key={n.label} className="group relative">
              <Link href={n.href} className="px-4 py-2 text-sm text-navy/75 transition-colors hover:text-gold-deep">{n.label}</Link>
              {n.children && (
                <div className="invisible absolute left-0 top-full w-60 translate-y-2 border border-navy/10 bg-paper p-2 opacity-0 shadow-lg transition-all duration-200 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  {n.children.map((c) => (
                    <Link key={c.href} href={c.href} className="block px-3 py-2 text-sm text-navy/75 hover:bg-sand hover:text-gold-deep">{c.label}</Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <Link href="/basket" className="ml-3 px-2 py-2 text-sm text-navy/75 hover:text-gold-deep">Basket{basket.length ? ` (${basket.length})` : ""}</Link>
          <Link href={user ? "/account" : "/login"} className="ml-1 border border-navy/30 px-4 py-2 text-sm text-navy transition-colors hover:border-navy">{user ? "My library" : "Sign in"}</Link>
        </nav>

        <button onClick={() => setOpen(!open)} aria-expanded={open} className="text-sm text-navy md:hidden">
          {open ? "Close" : "Menu"}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden md:hidden" aria-label="Mobile">
            <div className="flex flex-col gap-1 px-6 pb-8">
              {nav.flatMap((n) => n.children ?? [n]).map((l) => (
                <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-2 font-serif text-2xl text-navy">{l.label}</Link>
              ))}
              <Link href="/basket" onClick={() => setOpen(false)} className="py-2 font-serif text-2xl text-navy">Basket{basket.length ? ` (${basket.length})` : ""}</Link>
              <Link href={user ? "/account" : "/login"} onClick={() => setOpen(false)} className="py-2 font-serif text-2xl text-navy">{user ? "My library" : "Sign in"}</Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
