interface PageHeroProps {
  eyebrow: string;
  title: string;
  intro: string;
}

export function PageHero({ eyebrow, title, intro }: PageHeroProps) {
  return (
    <section className="section-dark relative overflow-hidden">
      <div
        className="grid-overlay pointer-events-none absolute inset-0 opacity-[0.06]"
        aria-hidden="true"
      />
      <div className="container-content relative py-20 sm:py-28">
        <p className="eyebrow animate-fade-up">{eyebrow}</p>
        <h1 className="mt-6 max-w-3xl text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-[3.4rem]">
          {title}
        </h1>
        <p className="mt-7 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">{intro}</p>
      </div>
      <div className="relative h-px bg-white/10" aria-hidden="true">
        <div className="absolute inset-y-0 left-0 w-40 bg-copper-400" />
      </div>
    </section>
  );
}
