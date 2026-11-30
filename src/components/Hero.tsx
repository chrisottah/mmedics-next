"use client";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";

const pulse =
  "M0 100 H180 l15 -10 l15 10 H300 l12 12 l18 -88 l22 120 l12 -44 H470 l20 -22 l25 22 H700 l12 12 l18 -88 l22 120 l12 -44 H860 l20 -22 l25 22 H1200";

export default function Hero() {
  const still = useReducedMotion();
  return (
    <section className="relative flex min-h-svh items-end overflow-hidden bg-navy pb-24 pt-40">
      <svg viewBox="0 0 1200 200" preserveAspectRatio="none" aria-hidden className="absolute inset-x-0 top-[34%] h-44 w-full">
        <motion.path d={pulse} fill="none" stroke="#c9a24f" strokeWidth={2} vectorEffect="non-scaling-stroke"
          initial={{ pathLength: still ? 1 : 0 }} animate={{ pathLength: 1 }}
          transition={{ duration: 2.8, ease: "easeInOut" }} />
      </svg>

      <div className="relative mx-auto w-full max-w-6xl px-6">
        <motion.h1
          initial={{ opacity: still ? 1 : 0, y: still ? 0 : 24 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: still ? 0 : 1.1, duration: 1 }}
          className="max-w-4xl font-serif text-[clamp(3rem,9vw,7.5rem)] font-light leading-[0.95] text-paper">
          Healing the whole person.
        </motion.h1>
        <motion.div
          initial={{ opacity: still ? 1 : 0 }} animate={{ opacity: 1 }} transition={{ delay: still ? 0 : 1.9, duration: 1 }}>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-paper/75">
            Dr Val Oje and Dr Uzo Oje are physicians and ministers. They teach, mentor and write about healing of body, mind and spirit.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/books/healing-demystified" className="bg-gold px-7 py-3.5 text-sm font-semibold text-deep transition-colors hover:bg-paper">Read Healing Demystified</Link>
            <Link href="/swat" className="border border-paper/30 px-7 py-3.5 text-sm text-paper transition-colors hover:border-gold hover:text-gold">Join SWAT</Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
