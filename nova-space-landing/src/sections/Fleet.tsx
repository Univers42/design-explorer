import { Reveal } from "@/components/Reveal"
import { ArrowUpRight } from "lucide-react"
import { cn } from "@/lib/utils"

const FLEET = [
  {
    name: "NOVA-1",
    role: "Light lift",
    payload: "1,400 kg to LEO",
    note: "The workhorse that started the reusable era.",
    accent: "story-ignition",
  },
  {
    name: "NOVA-9",
    role: "Medium lift",
    payload: "18,000 kg to LEO",
    note: "Nine engines, full first-stage recovery.",
    accent: "story-ascent",
  },
  {
    name: "NOVA Heavy",
    role: "Heavy lift",
    payload: "63,000 kg to LEO",
    note: "Three cores. The chapter for the biggest payloads.",
    accent: "story-orbit",
  },
  {
    name: "NOVA Deep",
    role: "Deep-space stage",
    payload: "Beyond Earth orbit",
    note: "Kick stage for the missions without a map.",
    accent: "story-deep",
  },
]

/**
 * The Fleet — presented as a horizontally scrollable "journey" track,
 * the panoramic Storytelling-Driven layout. Snap scrolling keeps each
 * vehicle a deliberate beat in the story.
 */
export function Fleet() {
  return (
    <section
      id="fleet"
      className="relative scroll-mt-24 py-24 md:py-32"
    >
      <div className="mx-auto mb-12 w-full max-w-7xl px-6 md:px-8">
        <Reveal from="up">
          <div className="mb-4 flex items-center gap-4 font-body text-xs uppercase tracking-[0.35em] text-muted-foreground">
            <span className="text-foreground">The Cast</span>
            <span className="h-px w-12 div-line" />
            <span>Meet the Fleet · scroll sideways</span>
          </div>
        </Reveal>
        <Reveal from="up" delay={80}>
          <h2 className="font-display text-3xl font-light uppercase tracking-tighter md:text-6xl">
            Every rocket, a character.
          </h2>
        </Reveal>
      </div>

      <div className="flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-6 md:px-8 [scrollbar-width:thin]">
        {FLEET.map((f, i) => (
          <Reveal
            key={f.name}
            from="up"
            delay={i * 80}
            className="snap-start"
          >
            <article
              className={cn(
                "group relative flex h-[26rem] w-[78vw] flex-col justify-between border border-nav-border p-6 transition-colors hover:border-foreground sm:w-[22rem]"
              )}
            >
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 opacity-25 transition-opacity group-hover:opacity-50"
                style={{
                  background: `linear-gradient(to top, hsl(var(--${f.accent}) / 0.5), transparent)`,
                }}
              />
              <div className="relative">
                <span
                  className="font-body text-[11px] uppercase tracking-[0.3em]"
                  style={{ color: `hsl(var(--${f.accent}))` }}
                >
                  {f.role}
                </span>
                <h3 className="mt-3 font-display text-4xl font-black tracking-tight text-foreground">
                  {f.name}
                </h3>
              </div>
              <div className="relative">
                <p className="font-body text-sm text-muted-foreground">
                  {f.note}
                </p>
                <div className="mt-5 flex items-center justify-between border-t border-nav-border pt-4">
                  <span className="font-display text-base font-medium text-foreground">
                    {f.payload}
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center bg-foreground text-background transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
