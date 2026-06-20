import { ArrowRight, ShieldCheck, TrendingUp, Play } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Sparkline } from "@/components/Sparkline"

const holdings = [
  { sym: "BTC", name: "Bitcoin", alloc: "42%", value: "$53,201", up: true },
  { sym: "ETH", name: "Ethereum", alloc: "31%", value: "$39,260", up: true },
  { sym: "SOL", name: "Solana", alloc: "18%", value: "$22,795", up: true },
]

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-20 sm:pt-36">
      {/* ambient background */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[-10%] h-[460px] w-[760px] -translate-x-1/2 rounded-full opacity-[0.16] blur-3xl [background:radial-gradient(circle,var(--brand-gold)_0%,transparent_70%)]" />
        <div className="absolute right-[-8%] top-[30%] h-[380px] w-[380px] rounded-full opacity-[0.14] blur-3xl [background:radial-gradient(circle,var(--brand-purple)_0%,transparent_70%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.06)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <Badge
            variant="outline"
            className="gap-1.5 border-border bg-secondary/60 px-3 py-1 text-muted-foreground"
          >
            <ShieldCheck className="text-primary" />
            Regulated · SOC 2 Type II · Proof of Reserves
          </Badge>

          <h1 className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            Your money,
            <br />
            <span className="text-gradient-gold">compounding.</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Buy, stake and grow 200+ crypto assets on a platform built for trust.
            Auto-compounding yield, custody you can verify on-chain, and fees shown
            in full before you ever confirm.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button size="lg" className="cursor-pointer text-base">
              Open free account
              <ArrowRight />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="cursor-pointer text-base"
            >
              <Play />
              See how it works
            </Button>
          </div>

          <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4">
            <div>
              <dt className="text-sm text-muted-foreground">Assets secured</dt>
              <dd className="tnum font-mono text-xl font-semibold text-foreground">
                $4.2B+
              </dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">Avg. staking APY</dt>
              <dd className="tnum font-mono text-xl font-semibold text-pos">
                5.1%
              </dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">Investors</dt>
              <dd className="tnum font-mono text-xl font-semibold text-foreground">
                1.2M
              </dd>
            </div>
          </dl>
        </div>

        {/* Portfolio preview card */}
        <div className="relative">
          <div
            aria-hidden
            className="absolute -inset-px rounded-2xl bg-gradient-to-br from-primary/30 via-purple/20 to-transparent opacity-70 blur-[2px]"
          />
          <div className="relative rounded-2xl border border-border bg-card/90 p-6 shadow-2xl backdrop-blur-sm">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Portfolio value</p>
                <p className="tnum mt-1 font-mono text-3xl font-bold tracking-tight">
                  $126,540.18
                </p>
              </div>
              <Badge className="gap-1 bg-pos/15 text-pos">
                <TrendingUp className="size-3" />
                +12.4%
              </Badge>
            </div>

            <div className="mt-5 rounded-xl border border-border/70 bg-background/50 p-3">
              <Sparkline
                data={[42, 44, 43, 47, 52, 50, 56, 60, 58, 64, 70, 74, 86]}
                positive
                width={520}
                height={96}
                className="h-24 w-full"
              />
            </div>

            <div className="mt-5 space-y-1">
              {holdings.map((h) => (
                <div
                  key={h.sym}
                  className="flex items-center justify-between rounded-lg px-2 py-2.5 transition-colors hover:bg-accent/60"
                >
                  <div className="flex items-center gap-3">
                    <span className="grid size-9 place-items-center rounded-full bg-secondary font-mono text-xs font-semibold text-foreground">
                      {h.sym}
                    </span>
                    <div>
                      <p className="text-sm font-medium">{h.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {h.alloc} allocation
                      </p>
                    </div>
                  </div>
                  <span className="tnum font-mono text-sm font-medium">
                    {h.value}
                  </span>
                </div>
              ))}
            </div>

            <Button className="mt-5 w-full cursor-pointer">
              Start earning 5.1% APY
              <ArrowRight />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
