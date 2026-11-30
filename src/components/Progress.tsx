"use client";
import { motion } from "motion/react";

export default function Progress({ value }: { value: number }) {
  return (
    <div className="h-1.5 w-full bg-paper/15">
      <motion.div className="h-full bg-gold" initial={{ width: 0 }} whileInView={{ width: `${value}%` }}
        viewport={{ once: true }} transition={{ duration: 1.4, ease: "easeOut" }} />
    </div>
  );
}
