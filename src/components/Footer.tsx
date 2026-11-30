import Link from "next/link";
import { nav } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-deep text-paper/70">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div>
          <p className="font-serif text-2xl text-paper">The Mystic Medics</p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed">The home of Dr Val Oje and Dr Uzo Oje. Teaching on healing for body, mind and spirit.</p>
        </div>
        {nav.slice(0, 3).map((n) => (
          <div key={n.label}>
            <p className="text-sm text-paper">{n.label}</p>
            <ul className="mt-4 space-y-2 text-sm">
              {(n.children ?? [n]).map((c) => (
                <li key={c.href}><Link href={c.href} className="hover:text-gold">{c.label}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-paper/10 px-6 py-6 text-center text-xs text-paper/50">
        © 2026 The Mystic Medics. Placeholder content and images.
      </div>
    </footer>
  );
}
