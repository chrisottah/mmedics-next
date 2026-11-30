import PageHero from "@/components/PageHero";

export const metadata = { title: "SWAT | The Mystic Medics" };

const facts = [
  ["Daily", "Teaching and prayer, delivered where you already are."],
  ["Telegram and WhatsApp", "Two circles to join, so you can stay close to the community."],
  ["Live programmes", "Special sessions streamed on SWAT TV."],
];

export default function Swat() {
  return (
    <>
      <PageHero title="SWAT" lead="A mentoring and prayer community led by Dr Val and Dr Uzo, with a permanent home on the web." />
      <section className="mx-auto grid max-w-6xl gap-16 px-6 py-24 md:grid-cols-[1.3fr_1fr]">
        <div className="max-w-xl space-y-6 text-lg leading-relaxed text-text/80">
          <h2 className="font-serif text-4xl leading-tight text-navy">Mentorship that meets you every day.</h2>
          <p>[Placeholder] How SWAT began, who it is for and what a normal week looks like for a member.</p>
          <p>[Placeholder] What members say, how to take part and what to expect in your first month.</p>
          <div className="flex flex-wrap gap-4 pt-4">
            <a href="#" className="bg-navy px-7 py-3.5 text-sm font-semibold text-paper transition-colors hover:bg-deep">Join on Telegram</a>
            <a href="#" className="border border-navy/30 px-7 py-3.5 text-sm text-navy transition-colors hover:border-navy">Join on WhatsApp</a>
          </div>
        </div>
        <dl className="space-y-6 self-start border-l border-navy/15 pl-8">
          {facts.map(([t, d]) => <div key={t}><dt className="font-serif text-2xl text-navy">{t}</dt><dd className="text-sm text-text/65">{d}</dd></div>)}
        </dl>
      </section>
    </>
  );
}
