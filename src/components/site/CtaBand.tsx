import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export function CtaBand() {
  const { t } = useI18n();
  return (
    <section className="mx-auto max-w-7xl px-5 pb-28">
      <div className="reveal relative overflow-hidden rounded-3xl border border-primary/30 bg-card p-10 text-center md:p-20">
        <div className="absolute inset-0 bg-gradient-primary opacity-20" />
        <div className="absolute -bottom-32 start-1/2 size-96 -translate-x-1/2 rounded-full bg-primary/40 blur-3xl" />
        <div className="relative">
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl">{t.home.ctaTitle}</h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">{t.home.ctaSub}</p>
          <Link to="/contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-foreground px-7 py-3.5 font-semibold text-background transition-transform hover:scale-105">
            {t.nav.cta} <ArrowUpRight className="size-4 rtl:-scale-x-100" />
          </Link>
        </div>
      </div>
    </section>
  );
}
