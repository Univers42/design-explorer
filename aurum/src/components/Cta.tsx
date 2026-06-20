import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/Reveal"

export function Cta() {
  return (
    <section className="px-5 py-24">
      <Reveal className="mx-auto max-w-5xl">
        <div className="relative overflow-hidden rounded-3xl border border-primary/30 bg-card px-6 py-16 text-center sm:px-12">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-90 [background:radial-gradient(60%_120%_at_50%_0%,rgba(245,158,11,0.16),transparent_70%)]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-24 left-1/2 h-64 w-[640px] -translate-x-1/2 rounded-full opacity-20 blur-3xl [background:radial-gradient(circle,var(--brand-purple),transparent_70%)]"
          />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Start earning <span className="text-gradient-gold">5.1% APY</span>{" "}
              today
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
              Open a free account in under two minutes. No minimums, no lock-ups,
              and fees shown in full before you confirm.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Button size="lg" className="cursor-pointer text-base">
                Open free account
                <ArrowRight />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="cursor-pointer text-base"
              >
                Talk to sales
              </Button>
            </div>
            <p className="mt-6 font-mono text-xs text-muted-foreground">
              Capital at risk · Crypto is volatile · Not investment advice
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
