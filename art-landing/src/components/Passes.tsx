import { Check, Star } from "lucide-react"
import { FadeUp } from "@/components/FadeUp"
import { Button } from "@/components/ui/button"
import { plans } from "@/data"
import { cn } from "@/lib/utils"

export function Passes() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="passes" className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <FadeUp rotate={1}>
        <div className="mb-12 text-center">
          <h2 className="font-black text-5xl uppercase leading-none tracking-tighter sm:text-7xl">
            pick a
            <span className="ml-3 inline-block rotate-2 bg-chaos-green px-3 shadow-hard">
              pass
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-md border-[3px] border-ink bg-paper px-4 py-2 font-mono text-sm font-bold shadow-hard">
            no annual lock-ins. cancel whenever. all prices in human dollars / month.
          </p>
        </div>
      </FadeUp>

      <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
        {plans.map((plan, i) => (
          <FadeUp key={plan.name} delay={i * 0.07} rotate={plan.featured ? 0 : i % 2 ? 2 : -2}>
            <div
              className={cn(
                "relative flex h-full flex-col border-[3px] border-ink p-6 transition-all hover:-translate-y-[4px]",
                plan.featured
                  ? "shadow-hard-lg lg:-mt-4 lg:scale-[1.04]"
                  : "shadow-hard"
              )}
              style={{ background: plan.bg }}
            >
              {plan.featured && (
                <span className="absolute -right-3 -top-4 z-10 inline-flex rotate-6 items-center gap-1 border-[3px] border-ink bg-ink px-3 py-1 font-black text-xs uppercase text-paper shadow-hard-pink">
                  <Star className="size-3.5 fill-chaos-yellow text-chaos-yellow" />
                  most chaotic
                </span>
              )}

              <h3 className="font-black text-3xl uppercase tracking-tight">{plan.name}</h3>
              <p className="mt-1 font-mono text-sm font-bold">{plan.tagline}</p>

              <div className="my-5 flex items-end gap-1 border-y-[3px] border-ink py-4">
                <span className="font-black text-6xl leading-none">{plan.price}</span>
                <span className="mb-1 font-mono text-sm font-bold">/mo</span>
              </div>

              <ul className="flex flex-1 flex-col gap-3">
                {plan.perks.map((perk) => (
                  <li key={perk} className="flex items-start gap-2 font-mono text-sm font-bold">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center border-2 border-ink bg-paper">
                      <Check className="size-3.5" />
                    </span>
                    {perk}
                  </li>
                ))}
              </ul>

              <Button
                variant={plan.featured ? "ink" : "default"}
                className="mt-6 w-full"
                onClick={() => go("#join")}
              >
                {plan.featured ? "go gremlin" : "grab it"}
              </Button>
            </div>
          </FadeUp>
        ))}
      </div>
    </section>
  )
}
