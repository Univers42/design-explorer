import { useEffect, useRef, useState } from "react"
import { ArrowDown, Leaf, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

/**
 * ScrollFloat — the fixed hero overlay (z-10). The headline is set in the
 * Dirtyline display face; supporting copy floats up and the whole layer
 * fades as you scroll into the journey below. Pure OLED black backdrop so
 * the neon type does the talking.
 */
export function Hero() {
  const [opacity, setOpacity] = useState(1)
  const [shift, setShift] = useState(0)
  const ticking = useRef(false)

  useEffect(() => {
    const onScroll = () => {
      if (ticking.current) return
      ticking.current = true
      requestAnimationFrame(() => {
        const y = window.scrollY
        const vh = window.innerHeight
        // fade hero out across the first ~1.2 viewports of the 500vh page
        const p = Math.min(1, y / (vh * 1.2))
        setOpacity(1 - p)
        setShift(p * -60)
        ticking.current = false
      })
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <section
      className="pointer-events-none fixed inset-0 z-10 flex flex-col items-center justify-center px-6 text-center"
      style={{ opacity, transform: `translateY(${shift}px)` }}
      aria-label="Urban Jungle hero"
    >
      {/* OLED scrim so neon type stays AAA-legible over the video */}
      <div className="scrim pointer-events-none absolute inset-0 -z-10" />

      <div className="pointer-events-auto flex flex-col items-center">
        <span className="mb-7 inline-flex items-center gap-2 rounded-full border border-hairline bg-black/60 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.32em] text-neon backdrop-blur">
          <Leaf className="size-3.5" /> Rewilding the concrete grid
        </span>

        <h1 className="font-dirtyline text-[clamp(3.4rem,15vw,13rem)] leading-[0.82] text-fg">
          <span className="block glow-text neon-grad">URBAN</span>
          <span className="block text-fg/95">JUNGLE</span>
        </h1>

        <p className="mt-7 max-w-xl font-serif text-xl italic leading-relaxed text-fg-dim sm:text-2xl">
          A scroll-driven descent through living architecture — where the city
          breathes, the walls bloom, and the dark gives way to green.
        </p>

        <div className="mt-9 flex flex-col items-center gap-4 sm:flex-row">
          <Button
            asChild
            size="lg"
            className="glow-box cursor-pointer rounded-full bg-neon px-8 text-base font-bold text-[#00120a] hover:bg-neon-2"
          >
            <a href="#manifesto">
              <Sparkles className="size-4" /> Enter the canopy
            </a>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="cursor-pointer rounded-full border-hairline bg-black/40 px-8 text-base font-semibold text-fg backdrop-blur hover:border-neon/60 hover:text-neon"
          >
            <a href="#projects">View the field guide</a>
          </Button>
        </div>
      </div>

      {/* scroll cue */}
      <div
        className="absolute bottom-8 flex flex-col items-center gap-2 text-fg-faint"
        style={{ opacity }}
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.4em]">
          Scroll to grow
        </span>
        <ArrowDown className="size-4 animate-bounce text-neon" />
      </div>
    </section>
  )
}
