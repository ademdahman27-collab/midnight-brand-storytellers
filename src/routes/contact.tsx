import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { Check, CheckCircle2, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useI18n, SERVICE_KEYS, type ServiceKey } from "@/lib/i18n";
import { PageHero } from "@/components/site/PageHero";
import { ServiceIcon } from "@/components/site/ServiceIcon";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Madar Agency" },
      { name: "description", content: "Start a project with Madar Agency. Tell us about your brand and the services you need." },
      { property: "og:title", content: "Contact — Madar Agency" },
      { property: "og:description", content: "Start a project with Madar Agency." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

const SERVICE_EN: Record<ServiceKey, string> = {
  graphic: "Graphic Design", web: "Web Development", video: "Video Editing",
  film: "Filmmaking", community: "Community Management", consulting: "Consulting",
};

type Fields = "firstName" | "lastName" | "phone" | "brand" | "industry";

function Contact() {
  const { t, lang } = useI18n();
  const c = t.contact;
  const [vals, setVals] = useState<Record<Fields, string>>({ firstName: "", lastName: "", phone: "", brand: "", industry: "" });
  const [services, setServices] = useState<ServiceKey[]>([]);
  const [errors, setErrors] = useState<Partial<Record<Fields | "services", string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");

  const schema = z.object({
    firstName: z.string().trim().min(1, c.required).max(100),
    lastName: z.string().trim().min(1, c.required).max(100),
    phone: z.string().trim().regex(/^\+?[0-9\s\-()]{5,30}$/, c.invalidPhone),
    brand: z.string().trim().min(1, c.required).max(150),
    industry: z.string().trim().min(1, c.required).max(150),
    services: z.array(z.enum(SERVICE_KEYS)).min(1, c.pickService),
  });

  const toggle = (k: ServiceKey) => setServices((s) => (s.includes(k) ? s.filter((x) => x !== k) : [...s, k]));

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const r = schema.safeParse({ ...vals, services });
    if (!r.success) {
      const errs: typeof errors = {};
      for (const i of r.error.issues) {
        const key = i.path[0] as Fields | "services";
        errs[key] ??= i.message;
      }
      setErrors(errs);
      return;
    }
    setErrors({});
    setStatus("sending");
    const d = r.data;
    const { error } = await supabase.from("contact_submissions").insert({
      first_name: d.firstName, last_name: d.lastName, phone: d.phone, brand_name: d.brand,
      industry: d.industry, services: d.services.map((k) => SERVICE_EN[k]), language: lang,
    });
    setStatus(error ? "error" : "done");
  }

  const field = (k: Fields, label: string, type = "text", ph?: string) => (
    <div>
      <label htmlFor={k} className="mb-2 block text-sm font-medium">{label}</label>
      <input
        id={k}
        type={type}
        value={vals[k]}
        placeholder={ph}
        onChange={(e) => setVals({ ...vals, [k]: e.target.value })}
        aria-invalid={!!errors[k]}
        dir={type === "tel" ? "ltr" : undefined}
        className="h-12 w-full rounded-xl border border-input bg-background/60 px-4 outline-hidden transition-colors placeholder:text-muted-foreground/60 focus:border-primary focus:ring-3 focus:ring-primary/20 rtl:text-right"
      />
      {errors[k] && <p className="mt-1.5 text-sm text-destructive">{errors[k]}</p>}
    </div>
  );

  return (
    <>
      <PageHero eyebrow={c.eyebrow} title={c.title} sub={c.sub} />
      <section className="mx-auto max-w-3xl px-5 pb-28">
        <div className="animate-fade-up rounded-3xl border border-border bg-card/80 p-6 shadow-glow backdrop-blur md:p-10">
          {status === "done" ? (
            <div className="py-12 text-center">
              <CheckCircle2 className="mx-auto size-16 text-primary-glow" />
              <p className="mx-auto mt-6 max-w-md text-lg">{c.success}</p>
              <button type="button" className="mt-8 rounded-full border border-border px-6 py-3 hover:bg-accent" onClick={() => { setStatus("idle"); setVals({ firstName: "", lastName: "", phone: "", brand: "", industry: "" }); setServices([]); }}>
                {c.another}
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="grid gap-6">
              <div className="grid gap-6 sm:grid-cols-2">
                {field("firstName", c.firstName)}
                {field("lastName", c.lastName)}
              </div>
              <div className="grid gap-6 sm:grid-cols-2">
                {field("phone", c.phone, "tel", "+966 5X XXX XXXX")}
                {field("brand", c.brand)}
              </div>
              {field("industry", c.industry, "text", c.industryPh)}
              <fieldset>
                <legend className="mb-1 text-sm font-medium">{c.servicesLabel}</legend>
                <p className="mb-3 text-sm text-muted-foreground">{c.servicesHint}</p>
                <div className="grid gap-3 sm:grid-cols-2">
                  {SERVICE_KEYS.map((k) => {
                    const on = services.includes(k);
                    return (
                      <button key={k} type="button" role="checkbox" aria-checked={on} onClick={() => toggle(k)}
                        className={`flex items-center gap-3 rounded-xl border p-4 text-start transition-all ${on ? "border-primary bg-primary/10" : "border-input hover:border-primary/50"}`}>
                        <ServiceIcon k={k} className={`size-5 shrink-0 ${on ? "text-primary-glow" : "text-muted-foreground"}`} />
                        <span className="min-w-0 flex-1 font-medium">{t.services[k].t}</span>
                        <span className={`grid size-5 shrink-0 place-items-center rounded-md border ${on ? "border-transparent bg-gradient-primary" : "border-input"}`}>
                          {on && <Check className="size-3.5 text-primary-foreground" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
                {errors.services && <p className="mt-2 text-sm text-destructive">{errors.services}</p>}
              </fieldset>
              {status === "error" && <p className="text-sm text-destructive">{c.error}</p>}
              <button type="submit" disabled={status === "sending"} className="inline-flex h-13 items-center justify-center gap-2 rounded-full bg-gradient-primary py-3.5 font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-[1.02] disabled:opacity-60">
                {status === "sending" && <Loader2 className="size-4 animate-spin" />}
                {status === "sending" ? c.sending : c.submit}
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
