import { FadeUp } from "@/components/FadeUp"
import { SectionHeader } from "@/components/SectionHeader"
import { CAPABILITIES } from "@/data"

export function Capabilities() {
  return (
    <section className="relative mx-auto max-w-7xl px-5 py-12 md:px-12 md:py-20">
      <SectionHeader
        eyebrow="Capabilities"
        title={
          <>
            Built for the people who{" "}
            <span className="text-gradient">build reality.</span>
          </>
        }
      />
      <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CAPABILITIES.map((c, i) => {
          const Icon = c.icon
          return (
            <FadeUp
              key={c.title}
              delay={(i % 3) * 0.06}
              className="group rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-colors hover:bg-white/[0.04]"
            >
              <Icon className="size-6 text-gold transition-transform duration-300 group-hover:scale-110" />
              <h3 className="mt-4 font-display text-lg font-medium text-foreground">{c.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.body}</p>
            </FadeUp>
          )
        })}
      </div>
    </section>
  )
}
