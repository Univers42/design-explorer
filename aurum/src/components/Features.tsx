import {
  RefreshCw,
  Lock,
  Zap,
  LineChart,
  Globe,
  Wallet,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Reveal } from "@/components/Reveal"
import type { LucideIcon } from "lucide-react"

type Feature = { icon: LucideIcon; title: string; desc: string }

const features: Feature[] = [
  {
    icon: RefreshCw,
    title: "Auto-compounding yield",
    desc: "Staking rewards are reinvested automatically every epoch, so your balance grows without lifting a finger.",
  },
  {
    icon: Lock,
    title: "Verifiable custody",
    desc: "95% of assets in cold storage with MPC signing. Monthly Proof-of-Reserves you can check on-chain.",
  },
  {
    icon: Zap,
    title: "Instant settlement",
    desc: "Orders fill in milliseconds and crypto withdrawals clear within minutes of on-chain confirmation.",
  },
  {
    icon: LineChart,
    title: "Pro-grade charting",
    desc: "TradingView-class charts, limit and stop orders, and depth views built for active investors.",
  },
  {
    icon: Globe,
    title: "Global & compliant",
    desc: "Licensed across US, UK, EU and APAC, with assets tailored to each jurisdiction's rules.",
  },
  {
    icon: Wallet,
    title: "Transparent fees",
    desc: "Every fee is shown in full before you confirm. No hidden spreads, no deposit charges, ever.",
  },
]

export function Features() {
  return (
    <section id="features" className="py-24">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
            Why Aurum
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Built for serious wealth
          </h2>
          <p className="mt-4 text-muted-foreground">
            Everything you need to invest with confidence — engineered for
            security, speed and clarity.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 90} as="div">
              <Card className="group h-full gap-0 border-border bg-card/70 py-0 transition-colors hover:border-primary/40">
                <CardContent className="p-6">
                  <div className="grid size-11 place-items-center rounded-xl border border-border bg-secondary text-primary transition-colors group-hover:border-primary/40">
                    <f.icon className="size-5" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {f.desc}
                  </p>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
