import { Coins } from "lucide-react"
import { Reveal } from "@/components/Reveal"
import { assets } from "@/data"

export function Markets() {
  return (
    <section id="markets" className="bg-paper px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <span className="chip">Live markets</span>
          <h2 className="mt-4 max-w-2xl text-4xl sm:text-5xl">
            Bold numbers. No hidden spreads.
          </h2>
          <p className="mt-4 max-w-xl text-lg font-medium text-ink/70">
            Real-time prices for the assets people actually hold. Every fee is
            flat and printed in plain sight.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10 overflow-hidden rounded-[4px] border-2 border-ink">
            {/* header row */}
            <div className="grid grid-cols-[1.4fr_1fr_1fr_0.8fr] items-center bg-ink px-4 py-3 text-xs font-extrabold uppercase tracking-[0.12em] text-paper sm:px-6">
              <span>Asset</span>
              <span className="text-right">Price</span>
              <span className="text-right">24h</span>
              <span className="hidden text-right sm:block">Hold</span>
            </div>
            {assets.map((a, i) => (
              <div
                key={a.symbol}
                className={`grid grid-cols-[1.4fr_1fr_1fr_0.8fr] items-center px-4 py-4 sm:px-6 flat-transition hover:bg-sand ${
                  i !== assets.length - 1 ? "border-b-2 border-ink" : ""
                }`}
              >
                <span className="flex items-center gap-3">
                  <span
                    className="flex size-9 items-center justify-center rounded-[4px] border-2 border-ink text-ink"
                    style={{ background: a.color }}
                  >
                    <Coins className="size-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-bold leading-tight sm:text-base">
                      {a.name}
                    </span>
                    <span className="block text-xs font-semibold text-ink/55">
                      {a.symbol}
                    </span>
                  </span>
                </span>
                <span className="text-right text-sm font-bold sm:text-base">
                  {a.price}
                </span>
                <span className="text-right">
                  <span
                    className="inline-block rounded-[4px] px-2 py-0.5 text-xs font-extrabold"
                    style={{
                      background: a.up
                        ? "var(--color-emerald)"
                        : "var(--color-coral)",
                      color: "var(--color-ink)",
                    }}
                  >
                    {a.change}
                  </span>
                </span>
                <span className="hidden text-right sm:block">
                  <a
                    href="#start"
                    className="flat-transition inline-block rounded-[4px] border-2 border-ink px-3 py-1 text-xs font-extrabold hover:bg-amber"
                  >
                    Buy
                  </a>
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
