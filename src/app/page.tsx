import Link from "next/link";
import Hero from "@/components/Hero";
import Book3D from "@/components/Book3D";
import Progress from "@/components/Progress";
import { ministers, chapters, events } from "@/lib/data";

export default function Home() {
  return (
    <>
      <Hero />

      {/* Ministers: two panels, deliberately offset */}
      <section className="mx-auto max-w-6xl px-6 py-28">
        <h2 className="max-w-2xl font-serif text-4xl leading-tight text-navy md:text-5xl">
          Two callings, one mission: to see people made whole.
        </h2>
        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {ministers.map((m, i) => (
            <Link key={m.slug} href={`/ministers/${m.slug}`}
              className={`group relative flex min-h-[30rem] flex-col justify-end overflow-hidden p-8 md:p-10 ${i === 0 ? "bg-navy text-paper" : "bg-sand text-navy md:mt-20"}`}>
              <span aria-hidden className="absolute right-6 top-2 font-serif text-[16rem] leading-none opacity-[0.07] transition-transform duration-700 group-hover:scale-105">{m.initial}</span>
              <h3 className="font-serif text-4xl">{m.name}</h3>
              <p className="mt-3 max-w-sm opacity-80">{m.role}</p>
              <p className="mt-6 max-w-sm text-sm opacity-60">{m.blurb}</p>
              <span className="mt-8 w-fit border-b border-gold pb-1 text-sm">Read {m.name.split(" ").slice(0, 2).join(" ")}&rsquo;s story</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Books and workbooks: the memorable moment */}
      <section className="bg-sand py-28 text-navy">
        <div className="mx-auto grid max-w-6xl items-center gap-16 px-6 md:grid-cols-2">
          <div className="flex items-end justify-center gap-6 md:justify-start">
            <Book3D title="Healing Demystified" author="Dr Val Oje" />
            <Book3D title="[Dr Uzo's book]" author="Dr Uzo Oje" from="#3f4f46" to="#16201b" className="hidden w-40 sm:block" />
          </div>
          <div>
            <h2 className="font-serif text-4xl leading-tight md:text-5xl">Read the book. Then work through it.</h2>
            <p className="mt-6 max-w-lg text-text/75">
              Every book comes with a workbook you can complete online: reflections, exercises and a record of where you stopped.
            </p>
            <div className="mt-8 border border-navy/15 bg-paper p-6">
              <div className="mb-3 flex justify-between text-sm"><span>Your workbook</span><span className="text-gold-deep">4 of 10 chapters</span></div>
              <Progress value={40} />
              <ul className="mt-5 space-y-2 text-sm">
                {chapters.map((c) => (
                  <li key={c.n} className={c.done ? "text-navy/45" : "text-navy"}>
                    <span className="mr-3 inline-block w-5 text-gold-deep">{c.done ? "✓" : c.n}</span>Chapter {c.n}: {c.title}
                  </li>
                ))}
              </ul>
            </div>
            <Link href="/books" className="mt-8 inline-block bg-navy px-7 py-3.5 text-sm font-semibold text-paper transition-colors hover:bg-deep">Browse books and workbooks</Link>
          </div>
        </div>
      </section>

      {/* SWAT */}
      <section className="mx-auto grid max-w-6xl gap-12 px-6 py-28 md:grid-cols-[1.3fr_1fr]">
        <div>
          <h2 className="font-serif text-4xl leading-tight text-navy md:text-5xl">SWAT is where the teaching continues every day.</h2>
          <p className="mt-6 max-w-lg text-text/75">A mentoring and prayer community, now with a permanent home on the web. Join for daily teaching, live programmes and people to grow alongside.</p>
          <Link href="/swat" className="mt-8 inline-block bg-navy px-7 py-3.5 text-sm text-paper transition-colors hover:bg-gold hover:text-deep">Join SWAT</Link>
        </div>
        <dl className="space-y-6 self-end border-l border-navy/15 pl-8">
          {[["Daily", "Teaching and prayer"], ["Telegram and WhatsApp", "Where the community meets"], ["Live", "Special programmes on SWAT TV"]].map(([t, d]) => (
            <div key={t}><dt className="font-serif text-2xl text-navy">{t}</dt><dd className="text-sm text-text/65">{d}</dd></div>
          ))}
        </dl>
      </section>

      {/* Events */}
      <section className="bg-sand py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex items-end justify-between">
            <h2 className="font-serif text-4xl text-navy">Coming up</h2>
            <Link href="/events" className="border-b border-gold pb-1 text-sm text-navy">All events</Link>
          </div>
          <ul className="mt-10 divide-y divide-navy/15 border-y border-navy/15">
            {events.map((e) => (
              <li key={e.title} className="flex items-center gap-6 py-6">
                <div className="w-16 font-serif text-navy"><span className="block text-3xl">{e.day}</span><span className="text-sm text-gold-deep">{e.month}</span></div>
                <div className="flex-1"><p className="font-medium text-navy">{e.title}</p><p className="text-sm text-text/60">{e.where}</p></div>
                <span className="text-sm text-navy/70">{e.who}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
