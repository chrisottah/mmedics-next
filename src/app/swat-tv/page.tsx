import PageHero from "@/components/PageHero";
import { videos } from "@/lib/data";

export const metadata = { title: "SWAT TV | The Mystic Medics" };

export default function SwatTv() {
  return (
    <>
      <PageHero title="SWAT TV" lead="Livestreams and recorded teaching from Dr Val, Dr Uzo and guest ministers." />
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {videos.map((v) => (
            <a key={v.title} href="#" className="group block">
              <div className="relative aspect-video overflow-hidden bg-navy">
                <span aria-hidden className="absolute left-1/2 top-1/2 h-0 w-0 -translate-x-1/3 -translate-y-1/2 border-y-[14px] border-l-[22px] border-y-transparent border-l-paper/70 transition-transform duration-300 group-hover:scale-110" />
                <span className="absolute left-3 top-3 bg-paper px-2 py-0.5 text-xs text-navy">{v.kind}</span>
              </div>
              <p className="mt-4 font-medium text-navy">{v.title}</p>
              <p className="text-sm text-text/60">{v.speaker}, {v.date}</p>
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
