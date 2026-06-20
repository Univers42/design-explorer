import { useEffect, useRef, useState } from "react"
import { Quote } from "lucide-react"
import { Reveal } from "./Reveal"

/** Testimonial with a parallax image (max offset ~120px), depth-led. */
export function Testimonial() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const [offset, setOffset] = useState(0)
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReduced(m.matches)
  }, [])

  useEffect(() => {
    if (reduced) return
    let raf = 0
    const onScroll = () => {
      raf = requestAnimationFrame(() => {
        const el = wrapRef.current
        if (!el) return
        const r = el.getBoundingClientRect()
        const progress = (window.innerHeight - r.top) / (window.innerHeight + r.height)
        setOffset((Math.min(1, Math.max(0, progress)) - 0.5) * 120)
      })
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", onScroll)
      cancelAnimationFrame(raf)
    }
  }, [reduced])

  return (
    <section className="relative px-4 py-20 md:py-28">
      <div className="mx-auto max-w-3xl text-center">
        <Reveal>
          <span className="surface-extruded ring-emboss mx-auto mb-7 flex size-12 items-center justify-center rounded-xl">
            <Quote className="size-6 text-gold" />
          </span>
        </Reveal>
        <Reveal delay={0.1}>
          <blockquote className="font-display text-[1.9rem] font-semibold leading-[1.12] tracking-tight text-silver-bright sm:text-5xl">
            I left <span className="text-gold-leaf">Apple</span> to build the studio I always wanted to work with.
          </blockquote>
        </Reveal>
        <Reveal delay={0.18}>
          <p className="mt-6 font-display italic text-fog">— Viktor Oddy, Founder</p>
        </Reveal>
        <Reveal delay={0.24}>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-3 font-display text-xl font-medium text-silver/70">
            <span>Apple</span>
            <span>IDEO</span>
            <span>Polygon</span>
          </div>
        </Reveal>
      </div>

      <Reveal delay={0.2}>
        <div ref={wrapRef} className="mx-auto mt-14 h-[300px] max-w-4xl overflow-hidden rounded-[1.8rem] border border-silver/15 shadow-deep md:h-[440px]">
          <div
            className="size-full bg-cover bg-center will-change-transform"
            style={{
              transform: `translate3d(0, ${offset}px, 0) scale(1.18)`,
              backgroundImage:
                "linear-gradient(150deg, rgba(0,19,38,0.35), rgba(0,9,26,0.55)), radial-gradient(120% 90% at 20% 10%, #13507f 0%, transparent 55%), radial-gradient(100% 80% at 90% 30%, #800020 0%, transparent 50%), radial-gradient(140% 120% at 50% 120%, #c9a227 0%, transparent 45%), linear-gradient(180deg, #062544, #00091a)",
            }}
            aria-label="Studio render"
          />
        </div>
      </Reveal>
    </section>
  )
}
