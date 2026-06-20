import { FadeUp } from "@/components/FadeUp"
import { LiquidBg } from "@/components/LiquidBg"
import { LogoIcon } from "@/components/LogoIcon"
import { ShieldCheck, Activity, Layers } from "lucide-react"

const STATS = [
  { value: "$2.4B", label: "Reserves attested on-chain" },
  { value: "190+", label: "Countries reachable" },
  { value: "<0.4s", label: "Median settlement time" },
  { value: "1:1", label: "Always redeemable for USD" },
]

export function Meet() {
  return (
    <section id="network" className="relative px-6 py-24 md:py-32">
      <LiquidBg />
      <div className="mx-auto max-w-[88rem]">
        {/* Row 1 — headline + intro */}
        <div className="grid items-end gap-8 md:grid-cols-2">
          <FadeUp>
            <p className="mb-4 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-iris-violet">
              <LogoIcon className="h-4 w-4" />
              Meet USD Halo
            </p>
            <h2
              className="font-display text-4xl font-bold leading-[1.02] tracking-tight text-foreground md:text-6xl"
              style={{ letterSpacing: "-0.03em" }}
            >
              A dollar that
              <br />
              <span className="text-iris">earns as it rests.</span>
            </h2>
          </FadeUp>
          <FadeUp delay={0.1}>
            <p className="text-lg leading-relaxed text-muted-foreground">
              Halo is a fully-reserved digital dollar engineered for the
              on-chain economy. It holds its value like cash, settles in an
              instant, and quietly compounds rewards the moment it touches your
              wallet — no staking, no claiming, no friction.
            </p>
          </FadeUp>
        </div>

        {/* Row 2 — stat glass cards */}
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <FadeUp key={s.label} delay={i * 0.08}>
              <div className="glass-iris h-full rounded-3xl p-7 transition-transform duration-500 hover:-translate-y-1">
                <div
                  className="font-display text-4xl font-bold text-iris md:text-5xl"
                  style={{ letterSpacing: "-0.03em" }}
                >
                  {s.value}
                </div>
                <div className="mt-2 text-sm text-muted-foreground">
                  {s.label}
                </div>
              </div>
            </FadeUp>
          ))}
        </div>

        {/* Row 3 — three pillars */}
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {[
            {
              icon: ShieldCheck,
              t: "Reserved & attested",
              b: "Backed 1:1 by treasuries and cash, verifiable on-chain in real time.",
            },
            {
              icon: Activity,
              t: "Always streaming",
              b: "Rewards accrue continuously — your balance only ever moves up.",
            },
            {
              icon: Layers,
              t: "DeFi-native",
              b: "One surface for the deepest liquidity venues, with smart routing built in.",
            },
          ].map((p, i) => (
            <FadeUp key={p.t} delay={i * 0.08}>
              <div className="glass flex h-full items-start gap-4 rounded-3xl p-7">
                <span className="glass-strong flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl">
                  <p.icon className="h-6 w-6 text-iris-violet" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-foreground">
                    {p.t}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {p.b}
                  </p>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
