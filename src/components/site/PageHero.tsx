export function PageHero({ eyebrow, title, sub }: { eyebrow: string; title: string; sub: string }) {
  return (
    <section className="relative overflow-hidden pt-36 pb-16">
      <div className="grid-bg absolute inset-0" />
      <div className="absolute -top-32 start-1/2 size-[36rem] -translate-x-1/2 rounded-full bg-primary/25 blur-3xl animate-float" />
      <div className="relative mx-auto max-w-4xl px-5 text-center animate-fade-up">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-primary-glow">{eyebrow}</p>
        <h1 className="mt-4 font-display text-4xl font-bold tracking-tight md:text-6xl">{title}</h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">{sub}</p>
      </div>
    </section>
  );
}
