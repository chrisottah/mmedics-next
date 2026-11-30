"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { nav } from "@/lib/data";

export default function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const f = () => setSolid(window.scrollY > 24);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${solid || open ? "bg-deep/90 backdrop-blur-md" : "bg-transparent"}`}>
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="font-serif text-xl text-paper">The Mystic Medics</Link>

        <nav className="hidden items-center md:flex" aria-label="Main">
          {nav.map((n) => (
            <div key={n.label} className="group relative">
              <Link href={n.href} className="px-4 py-2 text-sm text-paper/80 transition-colors hover:text-gold">{n.label}</Link>
              {n.children && (
                <div className="invisible absolute left-0 top-full w-60 translate-y-2 border border-paper/10 bg-deep/95 p-2 opacity-0 backdrop-blur transition-all duration-200 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  {n.children.map((c) => (
                    <Link key={c.href} href={c.href} className="block px-3 py-2 text-sm text-paper/80 hover:bg-paper/5 hover:text-gold">{c.label}</Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        <button onClick={() => setOpen(!open)} aria-expanded={open} className="text-sm text-paper md:hidden">
          {open ? "Close" : "Menu"}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden md:hidden" aria-label="Mobile">
            <div className="flex flex-col gap-1 px-6 pb-8">
              {nav.flatMap((n) => n.children ?? [n]).map((l) => (
                <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-2 font-serif text-2xl text-paper">{l.label}</Link>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
