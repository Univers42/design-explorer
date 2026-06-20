import { ArrowRight } from "lucide-react"
import { Reveal } from "@/components/Reveal"
import { Button } from "@/components/ui/button"
import { STEPS } from "@/data"

// Funnel 3-step color strategy: problem (red) -> process (orange) -> solution (green)
const TONE: Record<string, { ring: string; chip: string; text: string }> = {
  problem: {
    ring: "ring-[var(--color-destructive)]/30",
    chip: "bg-[var(--color-destructive)]/10 text-[var(--color-destructive)]",
    text: "text-[var(--color-destructive)]",
  },
  process: {
    ring: "ring-[var(--color-urgency)]/30",
    chip: "bg-[var(--color-urgency)]/10 text-[var(--color-urgency)]",
    text: "text-[var(--color-urgency)]",
  },
  solution: {
    ring: "ring-[var(--color-success)]/30",
    chip: "bg-[var(--color-success)]/10 text-[var(--color-success)]",
    text: "text-[var(--color-success)]",
  },
}

export function Process() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="process" className="scroll-mt-28 border-y border-border bg-card/50 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow text-accent">The process</span>
          <h2 className="display mt-3 text-3xl font-extrabold sm:text-4xl">
            Three steps from leak to lift
          </h2>
          <p className="mt-4 text-muted-foreground">
            A clear funnel. Each step has one job — and one small commitment —
            so you always know exactly what happens next.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {STEPS.map((s, i) => {
            const tone = TONE[s.tone]
            return (
              <Reveal key={s.n} delay={i * 0.08}>
                <div className={`card-surface relative h-full p-6 ring-1 ${tone.ring}`}>
                  <div className="flex items-center justify-between">
                    <span className={`font-display text-4xl font-extrabold ${tone.text}`}>
                      {s.n}
                    </span>
                    <span className={`rounded-full px-3 py-1 font-mono text-[0.65rem] uppercase tracking-widest ${tone.chip}`}>
                      {s.tone}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {s.body}
                  </p>
                  {i < STEPS.length - 1 && (
                    <ArrowRight className="absolute -right-4 top-1/2 hidden size-6 -translate-y-1/2 text-muted-foreground/40 md:block" />
                  )}
                </div>
              </Reveal>
            )
          })}
        </div>

        <Reveal className="mt-12 text-center" delay={0.1}>
          <Button variant="cta" size="lg" onClick={() => go("#book")}>
            Start at step one — free <ArrowRight className="size-4" />
          </Button>
        </Reveal>
      </div>
    </section>
  )
}
