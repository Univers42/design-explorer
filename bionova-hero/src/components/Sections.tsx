import { ArrowUpRight, Check } from "lucide-react"
import { Reveal } from "./Reveal"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { OFFERINGS, STATS, PRICING, FAQS } from "@/data"
import { cn } from "@/lib/utils"

function scrollTo(href: string) {
  document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
}

/* ---------- Value-prop strip (Hero-Centric: single value prop) ---------- */
export function ValueProp() {
  return (
    <section id="about" className="border-y border-border bg-muted/60">
      <div className="mx-auto max-w-[1400px] px-5 py-20 lg:px-16 lg:py-28">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-hero-btn-strong">
            Why Bionova
          </p>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="mt-4 max-w-4xl text-3xl font-semibold leading-[1.12] tracking-tight sm:text-4xl lg:text-5xl">
            Great science deserves great company-building. We pair operators,
            scientists and capital so founders can move from{" "}
            <span className="text-hero-btn-strong">lab to launch</span> without
            losing momentum.
          </h2>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------- Offerings ---------- */
export function Offerings() {
  return (
    <section id="offerings" className="mx-auto max-w-[1400px] px-5 py-20 lg:px-16 lg:py-28">
      <Reveal>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-hero-btn-strong">
          Offerings
        </p>
        <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
          Everything a bioventure needs, under one roof.
        </h2>
      </Reveal>

      <div className="mt-12 grid gap-4 sm:grid-cols-2">
        {OFFERINGS.map((o, i) => (
          <Reveal key={o.title} delay={i * 70}>
            <article className="group h-full rounded-[1.75rem] border border-border bg-white p-7 transition-all hover:-translate-y-1 hover:border-hero-btn hover:shadow-[0_24px_60px_-30px_hsl(213_84%_62%/0.55)]">
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-xl font-semibold">{o.title}</h3>
                <span className="grid size-10 shrink-0 place-items-center rounded-pill bg-accent text-accent-foreground transition-colors group-hover:bg-hero-btn group-hover:text-white">
                  <ArrowUpRight className="size-5" />
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {o.body}
              </p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

/* ---------- Stats / proof ---------- */
export function Stats() {
  return (
    <section className="border-y border-border bg-foreground text-white">
      <div className="mx-auto grid max-w-[1400px] grid-cols-2 gap-y-10 px-5 py-16 lg:grid-cols-4 lg:px-16">
        {STATS.map((s, i) => (
          <Reveal key={s.label} delay={i * 70} className="text-center">
            <p className="text-4xl font-bold tracking-tight text-hero-btn lg:text-6xl">
              {s.value}
            </p>
            <p className="mt-2 text-sm text-white/70">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

/* ---------- Pricing ---------- */
export function Pricing() {
  return (
    <section id="pricing" className="mx-auto max-w-[1400px] px-5 py-20 lg:px-16 lg:py-28">
      <Reveal className="text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-hero-btn-strong">
          Pricing
        </p>
        <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
          Engagements that scale with your venture.
        </h2>
      </Reveal>

      <div className="mt-14 grid gap-5 lg:grid-cols-3">
        {PRICING.map((p, i) => (
          <Reveal key={p.name} delay={i * 80}>
            <article
              className={cn(
                "flex h-full flex-col rounded-[2rem] border p-8 transition-all",
                p.featured
                  ? "border-transparent bg-hero-btn-ink text-white shadow-[0_40px_90px_-40px_hsl(214_60%_22%/0.8)] lg:-translate-y-3"
                  : "border-border bg-white hover:-translate-y-1 hover:shadow-[0_24px_60px_-30px_hsl(213_84%_62%/0.45)]"
              )}
            >
              {p.featured && (
                <span className="mb-4 w-fit rounded-pill bg-hero-btn px-3 py-1 text-xs font-semibold text-hero-btn-ink">
                  Most popular
                </span>
              )}
              <h3 className="text-lg font-semibold">{p.name}</h3>
              <p
                className={cn(
                  "mt-1 text-sm",
                  p.featured ? "text-white/75" : "text-muted-foreground"
                )}
              >
                {p.tagline}
              </p>
              <div className="mt-6 flex items-baseline gap-2">
                <span className="text-4xl font-bold tracking-tight">
                  {p.price}
                </span>
                <span
                  className={cn(
                    "text-sm",
                    p.featured ? "text-white/70" : "text-muted-foreground"
                  )}
                >
                  / {p.cadence}
                </span>
              </div>
              <ul className="mt-7 flex-1 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm">
                    <Check
                      className={cn(
                        "mt-0.5 size-4 shrink-0",
                        p.featured ? "text-hero-btn" : "text-hero-btn-strong"
                      )}
                    />
                    <span className={p.featured ? "text-white/90" : ""}>
                      {f}
                    </span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => scrollTo("#contact")}
                className={cn(
                  "mt-8 rounded-pill px-6 py-3 text-sm font-semibold transition-transform hover:scale-[1.03]",
                  p.featured
                    ? "bg-hero-btn text-hero-btn-ink"
                    : "bg-foreground text-white"
                )}
              >
                {p.cta}
              </button>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

/* ---------- FAQ ---------- */
export function Faq() {
  return (
    <section id="blog" className="border-t border-border bg-muted/60">
      <div className="mx-auto grid max-w-[1400px] gap-10 px-5 py-20 lg:grid-cols-[0.8fr_1.2fr] lg:px-16 lg:py-28">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-hero-btn-strong">
            FAQ
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Questions founders ask us first.
          </h2>
          <p className="mt-4 max-w-sm text-sm text-muted-foreground">
            Still unsure if Bionova is the right partner? Book an intro call and
            we&apos;ll tell you honestly.
          </p>
        </Reveal>
        <Reveal delay={100}>
          <Accordion
            type="single"
            collapsible
            defaultValue="item-0"
            className="rounded-[1.5rem] border border-border bg-white px-6"
          >
            {FAQS.map((f, i) => (
              <AccordionItem key={f.q} value={`item-${i}`}>
                <AccordionTrigger className="py-5 text-base font-semibold hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  )
}
