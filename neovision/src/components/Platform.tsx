import { FadeUp } from "@/components/FadeUp"
import { SectionHeader } from "@/components/SectionHeader"
import { FEATURES } from "@/data"
import { cn } from "@/lib/utils"

export function Platform() {
  return (
    <section id="platform" className="relative mx-auto max-w-7xl px-5 py-24 md:px-12 md:py-32">
      <SectionHeader
        eyebrow="Platform"
        title={
          <>
            One engine. <span className="text-gradient">Infinite worlds.</span>
          </>
        }
        body="Everything you need to design, render, and inhabit spatial experiences — engineered as one coherent stack."
      />

      <div className="mt-16 grid auto-rows-[minmax(180px,auto)] grid-cols-1 gap-4 md:grid-cols-3">
        {FEATURES.map((f, i) => {
          const Icon = f.icon
          const isGold = f.accent === "gold"
          return (
            <FadeUp
              key={f.title}
              delay={i * 0.06}
              className={cn(
                "group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-card/50 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-white/20",
                f.span
              )}
            >
              <div
                className={cn(
                  "pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100",
                  isGold ? "bg-gold/25" : "bg-violet/25"
                )}
              />
              <div className="relative">
                <span
                  className={cn(
                    "inline-grid size-11 place-items-center rounded-xl border",
                    isGold
                      ? "border-gold/30 bg-gold/10 text-gold"
                      : "border-violet/30 bg-violet/10 text-violet-2"
                  )}
                >
                  <Icon className="size-5" />
                </span>
              </div>
              <div className="relative mt-6">
                <h3 className="font-display text-xl font-medium text-foreground">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.body}</p>
              </div>
            </FadeUp>
          )
        })}
      </div>
    </section>
  )
}
