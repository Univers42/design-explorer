import { ArrowUpRight } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Sparkline } from "@/components/Sparkline"
import { Reveal } from "@/components/Reveal"
import { coins, type Coin } from "@/data"

const fmt = (n: number) =>
  n >= 1
    ? n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })
    : n.toLocaleString("en-US", { minimumFractionDigits: 3, maximumFractionDigits: 3 })

function Row({ c }: { c: Coin }) {
  const up = c.change >= 0
  return (
    <div className="grid grid-cols-[1fr_auto] items-center gap-4 rounded-xl px-3 py-3 transition-colors hover:bg-accent/50 sm:grid-cols-[1.4fr_1fr_0.8fr_1fr]">
      <div className="flex items-center gap-3">
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-secondary font-mono text-[11px] font-semibold">
          {c.symbol}
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-medium">{c.name}</p>
          <p className="font-mono text-xs text-muted-foreground">{c.symbol}</p>
        </div>
      </div>

      <div className="hidden justify-end sm:flex">
        <Sparkline data={c.spark} positive={up} width={96} height={32} />
      </div>

      <div className="hidden text-right sm:block">
        <span
          className={`tnum font-mono text-sm font-medium ${up ? "text-pos" : "text-neg"}`}
        >
          {up ? "+" : ""}
          {c.change.toFixed(2)}%
        </span>
      </div>

      <div className="text-right">
        <span className="tnum font-mono text-sm font-semibold">${fmt(c.price)}</span>
      </div>
    </div>
  )
}

const groups = [
  { key: "trending", label: "Trending" },
  { key: "gainers", label: "Top gainers" },
  { key: "stable", label: "Stablecoins" },
] as const

export function Markets() {
  return (
    <section id="markets" className="py-24">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
            Live markets
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Trade 200+ assets with deep liquidity
          </h2>
          <p className="mt-4 text-muted-foreground">
            Institutional pricing, tight spreads and real-time data. Prices shown
            are illustrative for this demo.
          </p>
        </Reveal>

        <Reveal delay={120} className="mt-10">
          <div className="rounded-2xl border border-border bg-card/60 p-3 sm:p-5">
            <Tabs defaultValue="trending">
              <div className="flex items-center justify-between gap-4 px-1">
                <TabsList>
                  {groups.map((g) => (
                    <TabsTrigger
                      key={g.key}
                      value={g.key}
                      className="cursor-pointer px-3"
                    >
                      {g.label}
                    </TabsTrigger>
                  ))}
                </TabsList>
                <a
                  href="#"
                  className="hidden items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground sm:flex"
                >
                  View all markets
                  <ArrowUpRight className="size-4" />
                </a>
              </div>

              {groups.map((g) => (
                <TabsContent key={g.key} value={g.key} className="mt-4">
                  <div className="mb-1 hidden grid-cols-[1.4fr_1fr_0.8fr_1fr] gap-4 px-3 text-xs uppercase tracking-wide text-muted-foreground sm:grid">
                    <span>Asset</span>
                    <span className="text-right">7d</span>
                    <span className="text-right">24h</span>
                    <span className="text-right">Price</span>
                  </div>
                  <div className="divide-y divide-border/60">
                    {coins
                      .filter((c) => c.groups.includes(g.key))
                      .map((c) => (
                        <Row key={c.symbol} c={c} />
                      ))}
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
