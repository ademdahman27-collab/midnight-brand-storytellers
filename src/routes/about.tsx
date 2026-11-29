import { createFileRoute } from "@tanstack/react-router";
import { useI18n } from "@/lib/i18n";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { useReveal } from "@/hooks/use-reveal";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Madar Agency" },
      { name: "description", content: "Meet Madar, a team of designers, filmmakers, developers and strategists." },
      { property: "og:title", content: "About — Madar Agency" },
      { property: "og:description", content: "Meet the team behind Madar Agency." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

function About() {
  const { t } = useI18n();
  useReveal();
  return (
    <>
      <PageHero eyebrow={t.about.eyebrow} title={t.about.title} sub={t.about.sub} />
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:grid-cols-2">
        <div className="reveal relative aspect-square overflow-hidden rounded-3xl border border-border bg-card">
          <div className="absolute inset-0 grid place-items-center">
            {[90, 70, 50, 30].map((s, i) => (
              <div key={s} className="absolute rounded-full border border-primary/30 animate-float" style={{ width: `${s}%`, height: `${s}%`, animationDelay: `${-i * 2}s` }} />
            ))}
            <div className="size-24 rounded-full bg-gradient-primary shadow-glow" />
          </div>
        </div>
        <div className="reveal flex flex-col justify-center">
          <h2 className="font-display text-3xl font-bold md:text-4xl">{t.about.storyTitle}</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{t.about.story}</p>
          <div className="mt-10 grid grid-cols-2 gap-6">
            {t.home.stats.slice(0, 2).map(([n, l]) => (
              <div key={l}>
                <div className="font-display text-4xl font-bold text-gradient">{n}</div>
                <div className="text-sm text-muted-foreground">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 pb-28">
        <h2 className="reveal font-display text-3xl font-bold md:text-4xl">{t.about.valuesTitle}</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {t.about.values.map(([h, d], i) => (
            <div key={h} className="reveal rounded-2xl border border-border bg-card p-8">
              <div className="font-display text-sm text-primary-glow">0{i + 1}</div>
              <h3 className="mt-3 font-display text-2xl font-semibold">{h}</h3>
              <p className="mt-2 text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
