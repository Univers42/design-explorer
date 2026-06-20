import { ShieldCheck, ArrowUpRight, Quote, Star } from "lucide-react"
import {
  PILLARS,
  STATS,
  CREDENTIALS,
  CASE_STUDIES,
  TESTIMONIALS,
} from "@/data"
import { Reveal } from "./Reveal"
import { CountUp } from "./CountUp"

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <span className="h-px w-8 bg-gold-deep" />
      <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-deep">
        {children}
      </span>
    </div>
  )
}

/* --- Trust band: certifications + audited stats (signature) --- */
export function TrustBand() {
  return (
    <section id="about" className="bg-paper py-24 text-ink">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-end">
          <Reveal>
            <Eyebrow>Trust, evidenced</Eyebrow>
            <h2 className="mt-5 max-w-xl font-display text-4xl leading-tight text-navy md:text-5xl">
              Capital deployed with conviction, governed without compromise.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/70">
              EVR is a venture capital firm built for institutions that cannot
              afford to be wrong. We pair quartile-leading returns with audited,
              third-party-verified impact — so every number we publish can
              withstand your due diligence.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-navy/10 bg-navy/10 shadow-authority">
              {CREDENTIALS.map((c) => (
                <div
                  key={c.title}
                  className="flex flex-col gap-3 bg-paper p-6"
                >
                  <c.icon className="h-7 w-7 text-trust" strokeWidth={1.6} />
                  <div>
                    <p className="font-semibold text-navy">{c.title}</p>
                    <p className="text-sm text-ink/60">{c.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Audited stats with count-up + metric pulse */}
        <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-navy/10 bg-navy/10 shadow-authority sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08}>
              <div className="group relative flex h-full flex-col gap-2 bg-paper p-8">
                <span className="font-display text-4xl text-navy md:text-5xl">
                  <CountUp value={s.value} />
                </span>
                <span className="font-medium text-ink">{s.label}</span>
                <span className="text-sm text-ink/55">{s.sub}</span>
                <span
                  className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-full bg-green/10 px-3 py-1 text-xs font-semibold text-green trust-pulse"
                  aria-hidden
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Verified
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* --- Approach pillars (on navy authority surface) --- */
export function Approach() {
  return (
    <section id="approach" className="bg-navy py-24 text-white">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal className="max-w-2xl">
          <Eyebrow>How we operate</Eyebrow>
          <h2 className="mt-5 font-display text-4xl leading-tight md:text-5xl">
            A disciplined route from first conviction to verified outcome.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {PILLARS.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <div className="group h-full rounded-2xl border border-white/10 bg-navy-2 p-8 transition-colors hover:border-gold-deep/50">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold-deep/15 text-gold-deep transition-colors group-hover:bg-gold-deep group-hover:text-navy">
                  <p.icon className="h-6 w-6" strokeWidth={1.6} />
                </div>
                <h3 className="mt-6 font-display text-2xl">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-white/65">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* --- Portfolio / case studies with metrics --- */
export function Portfolio() {
  return (
    <section id="portfolio" className="bg-paper-2 py-24 text-ink">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal className="max-w-2xl">
            <Eyebrow>Proof, not promises</Eyebrow>
            <h2 className="mt-5 font-display text-4xl leading-tight text-navy md:text-5xl">
              Case studies, with the metrics that matter.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <button
              onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-navy/20 px-5 py-2.5 text-sm font-medium text-navy transition-colors hover:bg-navy hover:text-paper"
            >
              Request full track record
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {CASE_STUDIES.map((cs, i) => (
            <Reveal key={cs.name} delay={i * 0.08}>
              <article className="flex h-full flex-col rounded-2xl border border-navy/10 bg-paper p-8 shadow-authority transition-shadow hover:shadow-authority-lg">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-trust">
                  {cs.sector}
                </span>
                <h3 className="mt-3 font-display text-2xl text-navy">{cs.name}</h3>
                <div className="mt-6 flex items-baseline gap-2">
                  <span className="font-display text-4xl text-navy">
                    <CountUp value={cs.metric} />
                  </span>
                  <span className="text-sm font-medium text-ink/60">
                    {cs.metricLabel}
                  </span>
                </div>
                <p className="mt-5 flex-1 leading-relaxed text-ink/70">{cs.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* --- Testimonials (social proof) --- */
export function Testimonials() {
  return (
    <section id="insights" className="bg-navy py-24 text-white">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <Reveal className="max-w-2xl">
          <Eyebrow>What allocators say</Eyebrow>
          <h2 className="mt-5 font-display text-4xl leading-tight md:text-5xl">
            Trusted by the institutions that scrutinize everything.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1}>
              <figure className="flex h-full flex-col rounded-2xl border border-white/10 bg-navy-2 p-8">
                <Quote className="h-8 w-8 text-gold-deep" />
                <div className="mt-4 flex gap-1" aria-label="5 out of 5">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className="h-4 w-4 fill-gold-deep text-gold-deep" />
                  ))}
                </div>
                <blockquote className="mt-5 flex-1 font-display text-xl leading-relaxed text-white/90">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6 border-t border-white/10 pt-5">
                  <p className="font-semibold">{t.name}</p>
                  <p className="text-sm text-white/55">{t.role}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
