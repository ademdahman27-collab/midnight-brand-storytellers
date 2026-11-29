import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { useI18n, SERVICE_KEYS, type ServiceKey } from "@/lib/i18n";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { ServiceIcon } from "@/components/site/ServiceIcon";
import { useReveal } from "@/hooks/use-reveal";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Portfolio — Madar Agency" },
      { name: "description", content: "Selected branding, web, film and social projects by Madar Agency." },
      { property: "og:title", content: "Portfolio — Madar Agency" },
      { property: "og:description", content: "Selected work by Madar Agency." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Portfolio,
});

const hues = [258, 230, 270, 215, 245, 200, 285, 225];

function Portfolio() {
  const { t } = useI18n();
  const [filter, setFilter] = useState<ServiceKey | "all">("all");
  useReveal();
  const items = t.portfolio.items.map((it, i) => ({ it, i })).filter(({ it }) => filter === "all" || it[2] === filter);
  return (
    <>
      <PageHero eyebrow={t.portfolio.eyebrow} title={t.portfolio.title} sub={t.portfolio.sub} />
      <section className="mx-auto max-w-7xl px-5 pb-28">
        <div className="flex flex-wrap justify-center gap-2">
          {(["all", ...SERVICE_KEYS] as const).map((k) => (
            <button key={k} type="button" onClick={() => setFilter(k)} className={`rounded-full border px-4 py-2 text-sm transition-colors ${filter === k ? "border-transparent bg-gradient-primary text-primary-foreground" : "border-border text-muted-foreground hover:text-foreground"}`}>
              {k === "all" ? t.portfolio.all : t.services[k].t}
            </button>
          ))}
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {items.map(({ it: [name, desc, k], i }) => (
            <article key={name} className={`group relative overflow-hidden rounded-3xl border border-border bg-card animate-fade-up aspect-[4/3]`}>
              <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110" style={{ background: `radial-gradient(circle at 30% 30%, oklch(0.6 0.2 ${hues[i] ?? 258} / 0.9), transparent 60%), radial-gradient(circle at 80% 80%, oklch(0.45 0.18 ${(hues[i] ?? 258) + 20} / 0.8), transparent 55%), var(--card)` }} />
              <div className="grid-bg absolute inset-0 opacity-50" />
              <ServiceIcon k={k} className="absolute end-8 top-8 size-16 text-foreground/20 transition-transform duration-700 group-hover:rotate-12" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-linear-to-t from-background/95 to-transparent p-8">
                <div className="min-w-0">
                  <p className="text-sm text-primary-glow">{t.services[k].t}</p>
                  <h3 className="mt-1 font-display text-2xl font-bold">{name}</h3>
                  <p className="text-muted-foreground">{desc}</p>
                </div>
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-foreground text-background transition-transform group-hover:rotate-45">
                  <ArrowUpRight className="size-5" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
