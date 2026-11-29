import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useI18n, SERVICE_KEYS } from "@/lib/i18n";
import { ServiceIcon } from "@/components/site/ServiceIcon";
import { useReveal } from "@/hooks/use-reveal";
import { CtaBand } from "@/components/site/CtaBand";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Madar Agency — Digital Marketing Agency" },
      { name: "description", content: "Design, web development, video, filmmaking, community management and consulting for ambitious brands." },
      { property: "og:title", content: "Madar Agency — Digital Marketing Agency" },
      { property: "og:description", content: "Design, web, film and social experiences that grow brands." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { t } = useI18n();
  useReveal();
  return (
    <>
      <section className="relative flex min-h-screen items-center overflow-hidden pt-24">
        <div className="grid-bg absolute inset-0" />
        <div className="absolute -top-40 -start-20 size-[40rem] rounded-full bg-primary/30 blur-3xl animate-float" />
        <div className="absolute -bottom-40 -end-20 size-[32rem] rounded-full bg-primary-glow/20 blur-3xl animate-float [animation-delay:-6s]" />
        <div className="relative mx-auto w-full max-w-7xl px-5">
          <div className="max-w-4xl">
            <p className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-1.5 text-sm text-muted-foreground">
              <span className="size-2 rounded-full bg-primary-glow" /> {t.home.eyebrow}
            </p>
            <h1 className="animate-fade-up mt-6 font-display text-5xl font-bold leading-[1.05] tracking-tight [animation-delay:.1s] md:text-8xl">
              {t.home.title1}
              <br />
              <span className="text-gradient">{t.home.title2}</span>
            </h1>
            <p className="animate-fade-up mt-6 max-w-2xl text-lg text-muted-foreground [animation-delay:.2s] md:text-xl">{t.home.sub}</p>
            <div className="animate-fade-up mt-10 flex flex-wrap gap-4 [animation-delay:.3s]">
              <Link to="/contact" className="group inline-flex items-center gap-2 rounded-full bg-gradient-primary px-7 py-3.5 font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-105">
                {t.home.cta1} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1 rtl:rotate-180" />
              </Link>
              <Link to="/portfolio" className="inline-flex items-center gap-2 rounded-full border border-border px-7 py-3.5 font-semibold transition-colors hover:bg-accent">
                {t.home.cta2}
              </Link>
            </div>
          </div>
          <div className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-4">
            {t.home.stats.map(([n, l]) => (
              <div key={l} className="bg-background/80 p-6 backdrop-blur">
                <div className="font-display text-3xl font-bold text-gradient md:text-4xl">{n}</div>
                <div className="mt-1 text-sm text-muted-foreground">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="overflow-hidden border-y border-border py-6" dir="ltr">
        <div className="flex w-max animate-marquee gap-12 whitespace-nowrap font-display text-2xl font-semibold text-muted-foreground/60">
          {[...SERVICE_KEYS, ...SERVICE_KEYS].map((k, i) => (
            <span key={i} className="flex items-center gap-12">{t.services[k].t}<span className="text-primary">✦</span></span>
          ))}
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-5 py-28">
        <div className="reveal max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-primary-glow">{t.home.servicesEyebrow}</p>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight md:text-5xl">{t.home.servicesTitle}</h2>
        </div>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICE_KEYS.map((k, i) => (
            <div key={k} className="reveal group relative overflow-hidden rounded-2xl border border-border bg-card p-8 transition-all duration-500 hover:-translate-y-1 hover:border-primary/50 hover:shadow-glow" style={{ transitionDelay: `${i * 60}ms` }}>
              <div className="absolute -end-16 -top-16 size-40 rounded-full bg-primary/0 blur-2xl transition-colors duration-500 group-hover:bg-primary/30" />
              <div className="relative flex size-12 items-center justify-center rounded-xl bg-accent text-primary-glow">
                <ServiceIcon k={k} className="size-6" />
              </div>
              <h3 className="relative mt-6 font-display text-xl font-semibold">{t.services[k].t}</h3>
              <p className="relative mt-2 text-muted-foreground">{t.services[k].d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-28">
        <div className="reveal max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-primary-glow">{t.home.processEyebrow}</p>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight md:text-5xl">{t.home.processTitle}</h2>
        </div>
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {t.home.process.map(([h, d], i) => (
            <div key={h} className="reveal border-t border-border pt-6">
              <div className="font-display text-5xl font-bold text-gradient">0{i + 1}</div>
              <h3 className="mt-4 font-display text-2xl font-semibold">{h}</h3>
              <p className="mt-2 text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}

