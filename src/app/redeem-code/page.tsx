"use client";
import Link from "next/link";
import { useState } from "react";
import { useRequireUser, useStore } from "@/lib/store";

export default function Redeem() {
  const { user } = useRequireUser();
  const { redeemCode } = useStore();
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [ok, setOk] = useState(false);
  if (!user) return null;

  return (
    <section className="mx-auto max-w-md px-6 pb-28 pt-40">
      <h1 className="font-serif text-5xl font-light text-navy">Redeem an access code</h1>
      <p className="mt-4 text-text/70">Bought a printed copy? Enter the code from your book to unlock its online workbook.</p>
      <form onSubmit={async (e) => { e.preventDefault(); setError(null); setOk(false); const err = await redeemCode(code); if (err) setError(err); else { setOk(true); setCode(""); } }} className="mt-10">
        <label htmlFor="code" className="text-sm text-navy">Access code</label>
        <input id="code" value={code} onChange={(e) => setCode(e.target.value)} required placeholder="MM-XXXX-XXXX-XXXX"
          className="mt-2 w-full border border-navy/20 bg-white px-4 py-3 text-sm uppercase focus:border-gold-deep focus:outline-none" />
        {error && <p role="alert" className="mt-4 border-l-2 border-red-700 pl-3 text-sm text-red-800">{error}</p>}
        {ok && <p role="status" className="mt-4 border-l-2 border-gold-deep pl-3 text-sm text-text/80">Code accepted. The workbook is now in <Link href="/account" className="underline">your library</Link>.</p>}
        <button className="mt-6 bg-navy px-7 py-3.5 text-sm font-semibold text-paper transition-colors hover:bg-deep">Redeem code</button>
      </form>
      <p className="mt-10 text-xs text-text/50">Prototype demo codes: MM-DEMO-HEAL-2026 (Healing Demystified), MM-DEMO-UZO-2026 (Dr Uzo&rsquo;s book). MM-USED-0000-0000 shows the already-used message.</p>
    </section>
  );
}
