import { FadeUp } from "./FadeUp"
import { FEATURES } from "@/data"
import { cn } from "@/lib/utils"

const accentMap: Record<
  string,
  { text: string; ring: string; glow: string }
> = {
  green: {
    text: "text-neon-green",
    ring: "group-hover:border-neon-green/50",
    glow: "group-hover:shadow-[0_0_24px_-6px_rgba(43,255,136,0.5)]",
  },
  cyan: {
    text: "text-neon-cyan",
    ring: "group-hover:border-neon-cyan/50",
    glow: "group-hover:shadow-[0_0_24px_-6px_rgba(61,240,255,0.5)]",
  },
  violet: {
    text: "text-neon-violet",
    ring: "group-hover:border-neon-violet/50",
    glow: "group-hover:shadow-[0_0_24px_-6px_rgba(157,107,255,0.5)]",
  },
  gold: {
    text: "text-neon-gold",
    ring: "group-hover:border-neon-gold/50",
    glow: "group-hover:shadow-[0_0_24px_-6px_rgba(255,209,102,0.5)]",
  },
}

export function Features() {
  return (
    <section id="vault" className="relative bg-black py-24 sm:py-32">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <FadeUp>
          <p className="mono text-xs uppercase tracking-[0.22em] text-neon-green glow-green">
            // The vault
          </p>
          <h2 className="mt-4 max-w-2xl text-[clamp(1.8rem,4.5vw,3rem)] font-extrabold leading-[1.05] tracking-[-0.02em] text-ink">
            Built dark, built deep, built to disappear.
          </h2>
          <p className="mt-4 max-w-xl text-ink-mute">
            Every credential lives behind hardware-grade encryption on a true
            #000000 canvas — engineered for low-light focus and zero light leak.
          </p>
        </FadeUp>

        <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-oled-line bg-oled-line/60 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => {
            const a = accentMap[f.accent]
            return (
              <FadeUp key={f.title} delay={i * 0.06}>
                <div
                  className={cn(
                    "group relative h-full border border-transparent bg-oled-900 p-7 transition-all duration-300",
                    a.ring,
                    a.glow
                  )}
                >
                  <div
                    className={cn(
                      "mb-5 grid h-12 w-12 place-items-center rounded-xl border border-oled-line bg-oled-800",
                      a.text
                    )}
                  >
                    <f.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-ink">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-mute">
                    {f.body}
                  </p>
                </div>
              </FadeUp>
            )
          })}
        </div>
      </div>
    </section>
  )
}
