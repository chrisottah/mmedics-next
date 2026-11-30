export default function PageHero({ title, lead }: { title: string; lead?: string }) {
  return (
    <section className="bg-gradient-to-b from-paper to-sand pb-20 pt-40">
      <div className="mx-auto max-w-6xl px-6">
        <h1 className="max-w-3xl font-serif text-5xl font-light leading-[1.02] text-navy md:text-7xl">{title}</h1>
        {lead && <p className="mt-6 max-w-xl text-lg leading-relaxed text-text/75">{lead}</p>}
      </div>
    </section>
  );
}
