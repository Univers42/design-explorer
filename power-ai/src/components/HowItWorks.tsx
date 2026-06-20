import { motion } from "motion/react"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { STEPS } from "@/data"

/* 3-step conversion funnel with a mini-CTA at the end of each progression */
export function HowItWorks({ onCta }: { onCta: () => void }) {
  return (
    <section
      id="how"
      className="scroll-mt-20 border-y border-border bg-secondary/60 py-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            Live in 3 steps
          </span>
          <h2 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
            From zero to shipping in minutes
          </h2>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              className="relative rounded-2xl border border-border bg-card p-7 trust-shadow"
            >
              <div className="flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-xl bg-primary font-mono text-base font-bold text-primary-foreground">
                  {s.n}
                </span>
                {i < STEPS.length - 1 && (
                  <ArrowRight className="hidden size-5 text-muted-foreground md:block" />
                )}
              </div>
              <h3 className="mt-5 text-xl font-bold tracking-tight">{s.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                {s.body}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Button size="lg" variant="cta" className="cta-glow" onClick={onCta}>
            Start your first playbook free
            <ArrowRight className="size-4" />
          </Button>
          <p className="mt-3 text-sm text-muted-foreground">
            No card required · setup takes under 2 minutes
          </p>
        </div>
      </div>
    </section>
  )
}
