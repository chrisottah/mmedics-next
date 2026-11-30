"use client";
import { motion } from "motion/react";

type Props = { title: string; author: string; from?: string; to?: string; className?: string };

export default function Book3D({ title, author, from = "#1b3558", to = "#0a1728", className = "w-56 sm:w-64" }: Props) {
  return (
    <motion.div whileHover="hover" initial="rest" className="[perspective:1200px]">
      <motion.div
        variants={{ rest: { rotateY: -26, rotateX: 4 }, hover: { rotateY: -6, rotateX: 0 } }}
        transition={{ type: "spring", stiffness: 110, damping: 16 }}
        className={`relative aspect-[3/4] [transform-style:preserve-3d] ${className}`}>
        <div className="absolute inset-0 flex flex-col justify-between rounded-sm p-6 shadow-[24px_32px_50px_-18px_rgba(0,0,0,0.7)]"
          style={{ background: `linear-gradient(145deg, ${from}, ${to})` }}>
          <span className="text-xs text-gold">{author}</span>
          <h3 className="font-serif text-2xl leading-tight text-paper">{title}</h3>
          <span className="h-px w-10 bg-gold" />
        </div>
        <div className="absolute inset-y-0 left-0 w-4 origin-left bg-black/40 [transform:rotateY(90deg)]" />
      </motion.div>
    </motion.div>
  );
}
