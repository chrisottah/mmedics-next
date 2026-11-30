"use client";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";

const pulse =
  "M0 100 H180 l15 -10 l15 10 H300 l12 12 l18 -88 l22 120 l12 -44 H470 l20 -22 l25 22 H700 l12 12 l18 -88 l22 120 l12 -44 H860 l20 -22 l25 22 H1200";

export default function Hero() {
  const still = useReducedMotion();
  return (
    <section className="relative flex min-h-svh flex-col justify-end overflow-hidden bg-gradient-to-b from-paper to-sand pb-20 pt-32 md:pb-24 md:pt-40">
      {/* Mobile: its own row above the headline. Desktop: sits behind it. */}
      <div aria-hidden className="mx-auto mb-10 w-full max-w-6xl px-6 md:absolute md:inset-x-0 md:top-[34%] md:mb-0 md:max-w-none md:px-0 md:opacity-70">
        <svg viewBox="0 0 1200 200" preserveAspectRatio="none" className="h-16 w-full md:h-44">
          <motion.path d={pulse} fill="none" stroke="#8f6f2a" strokeWidth={2} vectorEffect="non-scaling-stroke"
            initial={{ pathLength: still ? 1 : 0 }} animate={{ pathLength: 1 }}
            transition={{ duration: 2.8, ease: "easeInOut" }} />
        </svg>
      </div>

      <div className="relative mx-auto w-full max-w-6xl px-6">
        <motion.h1
          initial={{ opacity: still ? 1 : 0, y: still ? 0 : 24 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: still ? 0 : 1.1, duration: 1 }}
          className="max-w-4xl font-serif text-[clamp(3rem,9vw,7.5rem)] font-light leading-[0.95] text-navy">
          Healing the whole person.
        </motion.h1>
        <motion.div initial={{ opacity: still ? 1 : 0 }} animate={{ opacity: 1 }} transition={{ delay: still ? 0 : 1.9, duration: 1 }}>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-text/75">
            Dr Val Oje and Dr Uzo Oje are physicians and ministers. They teach, mentor and write about healing of body, mind and spirit.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/books/healing-demystified" className="bg-navy px-7 py-3.5 text-sm font-semibold text-paper transition-colors hover:bg-deep">Read Healing Demystified</Link>
            <Link href="/swat" className="border border-navy/30 px-7 py-3.5 text-sm text-navy transition-colors hover:border-navy">Join SWAT</Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
