import { ArrowRight, TrendingUp, Bitcoin, Coins } from "lucide-react"
import { motion } from "motion/react"
import { Button } from "@/components/ui/button"
import { VideoBg } from "@/components/VideoBg"
import { assets } from "@/data"

/* FLAT-DESIGN HERO showpiece:
   - solid color-blocked layout, hard 2px ink borders, zero shadow
   - bold geometric display type carrying all the hierarchy
   - a flat "wallet" card with a pure-CSS flat bar chart (no gradients)
   - same-origin video sits behind a solid flat scrim                */
export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16 sm:pt-28"
    >
      <VideoBg />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr]">
        {/* ---- Left: copy block ---- */}
        <div className="text-paper">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="chip border-amber bg-amber text-ink"
          >
            <TrendingUp className="size-3.5" /> Flat fees. Bold gains.
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="mt-5 text-[3rem] leading-[0.92] sm:text-[4.25rem] lg:text-[5rem]"
          >
            Build crypto
            <br />
            <span className="bg-amber px-2 text-ink">wealth</span>,{" "}
            <span className="text-blue">flat-out</span>
            <br />
            simple.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12 }}
            className="mt-6 max-w-md text-lg font-medium text-paper/85"
          >
            Buy, stake and grow Bitcoin, Ethereum and 200+ assets. One honest
            wallet, one flat fee, and numbers printed in bold.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.18 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Button asChild variant="amber" size="lg">
              <a href="#start">
                Open free account <ArrowRight className="size-4" />
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="bg-paper">
              <a href="#markets">See live markets</a>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.28 }}
            className="mt-9 flex items-center gap-6 text-sm font-bold text-paper/80"
          >
            <span className="flex items-center gap-2">
              <span className="size-2.5 rounded-full bg-emerald" /> $8.4B secured
            </span>
            <span className="flex items-center gap-2">
              <span className="size-2.5 rounded-full bg-amber" /> 2.1M wallets
            </span>
          </motion.div>
        </div>

        {/* ---- Right: flat wallet card ---- */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="rounded-[4px] border-2 border-ink bg-paper"
        >
          <div className="flex items-center justify-between rule-b bg-ink px-5 py-3 text-paper">
            <span className="flex items-center gap-2 font-display text-sm font-bold tracking-tight">
              <span className="flex size-7 items-center justify-center rounded-[4px] bg-amber text-ink">
                <Bitcoin className="size-4" />
              </span>
              My Wallet
            </span>
            <span className="chip border-emerald bg-emerald text-ink">+18.4% YTD</span>
          </div>

          <div className="rule-b px-5 py-5">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-ink/55">
              Total balance
            </p>
            <p className="mt-1 font-display text-4xl font-bold tracking-tight sm:text-5xl">
              $124,860.20
            </p>
            {/* Flat CSS bar chart — solid bars, hard baseline, no gradient */}
            <div className="mt-5 flex h-24 items-end gap-1.5 rule-b border-b-2 pb-0">
              {[42, 58, 50, 71, 64, 83, 76, 95, 88, 100].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t-[3px] flat-transition"
                  style={{
                    height: `${h}%`,
                    background:
                      i === 9 ? "var(--color-emerald)" : "var(--color-blue)",
                  }}
                />
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 divide-y-2 divide-ink">
            {assets.slice(0, 3).map((a) => (
              <div key={a.symbol} className="flex items-center gap-3 px-5 py-3">
                <span
                  className="flex size-9 items-center justify-center rounded-[4px] border-2 border-ink text-ink"
                  style={{ background: a.color }}
                >
                  <Coins className="size-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold leading-tight">{a.name}</p>
                  <p className="text-xs font-semibold text-ink/55">{a.symbol}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold leading-tight">{a.price}</p>
                  <p
                    className="text-xs font-extrabold"
                    style={{
                      color: a.up ? "var(--color-emerald)" : "var(--color-coral)",
                    }}
                  >
                    {a.change}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="rule-t p-3">
            <Button asChild variant="default" className="w-full">
              <a href="#start">Buy crypto</a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
