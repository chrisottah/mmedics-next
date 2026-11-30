"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Progress from "@/components/Progress";
import { useRequireUser, useStore } from "@/lib/store";
import { books, chapters } from "@/lib/data";

export default function Account() {
  const { user } = useRequireUser();
  const { signOut, addBook, isAdmin } = useStore();
  const router = useRouter();
  if (!user) return null;

  const mine = books.filter((b) => user.owned.includes(b.slug));
  const others = books.filter((b) => !user.owned.includes(b.slug));

  return (
    <section className="mx-auto max-w-6xl px-6 pb-28 pt-40">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h1 className="font-serif text-5xl font-light text-navy">Hello, {user.name.split(" ")[0]}</h1>
          <p className="mt-3 text-text/70">{user.email}</p>
        </div>
        <button onClick={async () => { await signOut(); router.push("/"); }} className="border border-navy/30 px-5 py-2.5 text-sm text-navy transition-colors hover:border-navy">Sign out</button>
      </div>

      <h2 className="mt-16 font-serif text-3xl text-navy">Your library</h2>
      <p className="mt-3 text-sm text-text/70">Have a code from a printed copy? <Link href="/redeem-code" className="border-b border-gold pb-0.5 text-navy">Redeem it here</Link>.{isAdmin && <> Site team: <Link href="/admin" className="border-b border-gold pb-0.5 text-navy">open admin</Link>.</>}</p>
      {mine.length === 0 ? (
        <p className="mt-6 max-w-lg text-text/75">Your library is empty. Add a book below to start its workbook.</p>
      ) : (
        <ul className="mt-6 divide-y divide-navy/15 border-y border-navy/15">
          {mine.map((b) => {
            const done = user.progress[b.slug]?.done.length ?? 0;
            return (
              <li key={b.slug} className="grid items-center gap-6 py-7 md:grid-cols-[1.5fr_1fr_auto]">
                <div><p className="font-serif text-2xl text-navy">{b.title}</p><p className="text-sm text-text/60">{b.authorName}</p></div>
                <div><div className="mb-2 text-sm text-text/70">{done} of {chapters.length} chapters</div><Progress value={(done / chapters.length) * 100} /></div>
                <Link href={`/workbook/${b.slug}`} className="bg-navy px-6 py-3 text-sm font-semibold text-paper transition-colors hover:bg-deep">{done ? "Continue workbook" : "Start workbook"}</Link>
              </li>
            );
          })}
        </ul>
      )}

      {others.length > 0 && (
        <>
          <h2 className="mt-16 font-serif text-3xl text-navy">More from Dr Val and Dr Uzo</h2>
          <ul className="mt-6 divide-y divide-navy/15 border-y border-navy/15">
            {others.map((b) => (
              <li key={b.slug} className="flex flex-wrap items-center justify-between gap-4 py-6">
                <div><p className="font-serif text-xl text-navy">{b.title}</p><p className="text-sm text-text/60">{b.authorName}</p></div>
                <button onClick={() => addBook(b.slug)} className="border border-navy/30 px-5 py-2.5 text-sm text-navy transition-colors hover:border-navy">Add to my library (demo)</button>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
