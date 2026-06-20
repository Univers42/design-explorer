import { useMemo, useState } from "react"
import { ArrowUpRight } from "lucide-react"
import { products, type Product } from "@/data"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useReveal } from "@/lib/useReveal"
import { cn } from "@/lib/utils"

type Filter = "all" | "ready-to-wear" | "accessories"

function Plate({ p, index }: { p: Product; index: number }) {
  // Asymmetric: every 5th plate spans two columns (editorial rhythm)
  const wide = index % 5 === 0
  return (
    <article
      className={cn(
        "group reveal flex flex-col border-rule-faint",
        wide ? "sm:col-span-2" : ""
      )}
    >
      <div
        className={cn(
          "relative w-full overflow-hidden",
          wide ? "aspect-[16/9]" : "aspect-[3/4]"
        )}
        style={{ background: p.tone }}
      >
        {/* folio + edition */}
        <span className="absolute left-3 top-3 z-10 font-mono text-[0.6rem] uppercase tracking-[0.25em] text-white/85">
          {p.edition}
        </span>
        <span className="absolute right-3 top-3 z-10 bg-white px-2 py-1 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-ink">
          {p.category === "ready-to-wear" ? "RTW" : "Acc."}
        </span>

        {/* Big serif initial as the editorial image stand-in */}
        <span className="pointer-events-none absolute inset-0 flex items-center justify-center font-display text-[7rem] font-black text-white/12">
          {p.name.charAt(0)}
        </span>

        {/* Quick-add reveal */}
        <div className="absolute inset-x-0 bottom-0 translate-y-full bg-ink/90 px-4 py-3 transition-transform duration-300 group-hover:translate-y-0">
          <button className="flex w-full cursor-pointer items-center justify-between font-mono text-[0.66rem] uppercase tracking-[0.2em] text-paper">
            Add to Bag <ArrowUpRight size={14} />
          </button>
        </div>
      </div>

      <div className="flex items-start justify-between gap-3 border-t border-rule px-1 pt-3">
        <div>
          <h3 className="font-display text-lg font-semibold leading-snug text-ink">
            {p.name}
          </h3>
          <p className="mt-1 max-w-xs text-sm leading-snug text-ink-faint">
            {p.blurb}
          </p>
        </div>
        <span className="shrink-0 font-mono text-sm text-ink">{p.price}</span>
      </div>
    </article>
  )
}

export function Collection() {
  const [filter, setFilter] = useState<Filter>("all")
  const ref = useReveal<HTMLDivElement>()

  const shown = useMemo(
    () => (filter === "all" ? products : products.filter((p) => p.category === filter)),
    [filter]
  )

  return (
    <section id="collection" ref={ref} className="border-b border-rule">
      <div className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6 lg:px-10 lg:py-20">
        {/* Section masthead */}
        <div className="reveal mb-8 grid grid-cols-1 items-end gap-6 border-b border-rule pb-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="folio mb-3">№ 02 — The Collection</p>
            <h2 className="display text-[clamp(2.5rem,6vw,5rem)] font-black text-ink">
              Ready to Wear,
              <br />
              <span className="italic font-medium">Read</span> to Keep.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-ink-soft lg:col-span-4">
            Six pieces from the Autumn issue, each carrying its atelier folio.
            Cut in Paris, finished by hand. Filter the rail below.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="reveal mb-10 flex items-center justify-between">
          <Tabs value={filter} onValueChange={(v) => setFilter(v as Filter)}>
            <TabsList variant="line" className="gap-6 border-none">
              {(
                [
                  ["all", "All"],
                  ["ready-to-wear", "Ready-to-Wear"],
                  ["accessories", "Accessories"],
                ] as const
              ).map(([val, label]) => (
                <TabsTrigger
                  key={val}
                  value={val}
                  className="!rounded-none border-0 px-0 font-mono text-[0.72rem] uppercase tracking-[0.2em] !text-ink-faint after:!bottom-[-6px] after:!bg-accent data-[state=active]:!text-ink"
                >
                  {label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
          <span className="hidden font-mono text-[0.66rem] uppercase tracking-[0.2em] text-ink-faint sm:block">
            {shown.length} pieces
          </span>
        </div>

        {/* Product grid */}
        <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((p, i) => (
            <Plate key={p.id} p={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
