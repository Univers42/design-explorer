import { ArrowRight } from "lucide-react"
import { Reveal } from "@/components/Reveal"
import { Button } from "@/components/ui/button"
import { steps } from "@/data"

export function Earn() {
  return (
    <section id="earn" className="rule-t bg-paper px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-end gap-6 sm:grid-cols-2">
          <Reveal>
            <span className="chip">Earn more</span>
            <h2 className="mt-4 text-4xl sm:text-5xl">
              Three flat steps to stacking.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-lg font-medium text-ink/70 sm:text-right">
              From sign-up to your first satoshi in minutes — then let auto-buys
              and staking compound up to <strong>9% APY</strong>.
            </p>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.08}>
              <div className="flex h-full flex-col rounded-[4px] border-2 border-ink bg-paper p-6 flat-transition hover:bg-sand">
                <div className="flex items-center justify-between">
                  <span className="font-display text-5xl font-bold text-blue">
                    {s.n}
                  </span>
                  <span className="flex size-11 items-center justify-center rounded-[4px] border-2 border-ink bg-amber text-ink">
                    <s.icon className="size-5" />
                  </span>
                </div>
                <h3 className="mt-5 text-2xl">{s.title}</h3>
                <p className="mt-2 text-[0.97rem] font-medium leading-relaxed text-ink/70">
                  {s.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-8 flex flex-col items-start justify-between gap-5 rounded-[4px] border-2 border-ink bg-emerald p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <p className="font-display text-3xl font-bold tracking-tight">
                Earn up to 9% APY on staking.
              </p>
              <p className="mt-1 font-semibold text-ink/75">
                Paid on-chain. Shown in flat numbers. Unstake anytime.
              </p>
            </div>
            <Button asChild variant="ink" size="lg">
              <a href="#start">
                Start earning <ArrowRight className="size-4" />
              </a>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
