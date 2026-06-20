import { useEffect, useRef, useState } from "react"
import { motion, useReducedMotion } from "motion/react"
import { ArrowDown, Sparkles } from "lucide-react"

const PORTAL_BG =
  "https://res.cloudinary.com/dy5er7kv5/image/upload/q_auto/f_auto/v1779707217/image_1_vdzwae.png"

export default function Hero() {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  useEffect(() => {
    if (reduce) return
    const el = ref.current
    if (!el) return
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      const px = (e.clientX - r.left) / r.width - 0.5
      const py = (e.clientY - r.top) / r.height - 0.5
      setTilt({ x: px, y: py })
    }
    el.addEventListener("pointermove", onMove)
    return () => el.removeEventListener("pointermove", onMove)
  }, [reduce])

  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <section
      id="hero"
      ref={ref}
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-4 pt-28 pb-16"
    >
      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        {/* copy */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="text-center lg:text-left"
        >
          <span className="glass iri-edge anim-bob mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs tracking-[0.18em] text-foreground/85 uppercase">
            <Sparkles className="h-3.5 w-3.5 text-lilac" />
            A liquid-glass dreamscape
          </span>

          <h1 className="font-serif text-5xl leading-[0.98] sm:text-6xl xl:text-7xl">
            <span className="block text-foreground/95">Step</span>
            <span className="text-iri text-chroma block">Into Wonder</span>
            <span className="mt-2 block text-3xl text-foreground/70 sm:text-4xl xl:text-5xl">
              through the flowing portal
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-md text-base leading-relaxed text-muted-foreground lg:mx-0 lg:text-lg">
            Dreamcore is a scroll-driven portal of morphing, iridescent glass —
            drift past the threshold into surreal, luminous worlds shaped around
            your imagination.
          </p>

          <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row lg:items-start">
            <button
              onClick={() => go("#gateway")}
              className="glass-strong glass-sheen iri-edge group inline-flex cursor-pointer items-center gap-2 rounded-full px-7 py-3.5 text-base font-medium text-foreground transition-transform duration-300 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              Enter the portal
              <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            </button>
            <button
              onClick={() => go("#realms")}
              className="glass inline-flex cursor-pointer items-center rounded-full px-7 py-3.5 text-base text-foreground/85 transition-colors duration-300 hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              Wander the realms
            </button>
          </div>

          <dl className="mt-12 flex justify-center gap-8 lg:justify-start">
            {[
              ["9", "dream realms"],
              ["∞", "iridescent skies"],
              ["0", "ways to wake"],
            ].map(([n, l]) => (
              <div key={l} className="text-center lg:text-left">
                <dt className="font-serif text-3xl text-iri">{n}</dt>
                <dd className="text-xs tracking-wide text-muted-foreground uppercase">
                  {l}
                </dd>
              </div>
            ))}
          </dl>
        </motion.div>

        {/* the portal showpiece */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          className="relative mx-auto flex aspect-square w-full max-w-md items-center justify-center"
          style={{
            transform: `perspective(1200px) rotateY(${tilt.x * 10}deg) rotateX(${-tilt.y * 10}deg)`,
            transition: "transform 0.4s cubic-bezier(0.22,1,0.36,1)",
          }}
        >
          {/* outer morphing iridescent ring */}
          <div className="blob anim-spin-slow absolute inset-0 -z-10 opacity-80"
            style={{
              background:
                "conic-gradient(from 0deg, #f3cdd6, #c3e3f4, #dcd2f2, #dcedc2, #f0e4c0, #f3cdd6)",
              filter: "blur(34px)",
            }}
          />

          {/* glass portal disc */}
          <div className="iri-edge relative grid aspect-square w-full place-items-center overflow-hidden rounded-full glass-strong glow-soft">
            <img
              src={PORTAL_BG}
              alt="A luminous dream portal"
              loading="eager"
              className="absolute inset-0 h-full w-full scale-110 object-cover opacity-80"
              style={{
                transform: `translate(${tilt.x * 18}px, ${tilt.y * 18}px) scale(1.15)`,
                transition: "transform 0.5s cubic-bezier(0.22,1,0.36,1)",
              }}
              onError={(e) => {
                ;(e.currentTarget as HTMLImageElement).style.display = "none"
              }}
            />
            {/* liquid-glass overlay sheen + chromatic rim */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(120% 100% at 30% 20%, rgba(255,255,255,0.35), transparent 45%), radial-gradient(80% 80% at 70% 85%, rgba(220,210,242,0.35), transparent 55%)",
                mixBlendMode: "screen",
              }}
            />
            {/* inner floating glass chip */}
            <div className="glass anim-float relative z-10 rounded-3xl px-6 py-4 text-center">
              <p className="font-serif text-2xl text-foreground">Threshold</p>
              <p className="text-xs tracking-[0.2em] text-foreground/70 uppercase">
                now open
              </p>
            </div>
          </div>

          {/* orbiting glass shards */}
          <div className="glass anim-float absolute -left-4 top-10 h-16 w-16 rounded-2xl" />
          <div
            className="glass anim-float absolute -right-2 bottom-12 h-20 w-20 rounded-full"
            style={{ animationDelay: "-4s" }}
          />
          <div
            className="glass anim-bob absolute -bottom-2 left-16 h-10 w-24 rounded-full"
            style={{ animationDelay: "-2s" }}
          />
        </motion.div>
      </div>

      {/* scroll cue */}
      <button
        onClick={() => go("#realms")}
        aria-label="Scroll to realms"
        className="anim-bob absolute bottom-6 left-1/2 z-10 -translate-x-1/2 cursor-pointer rounded-full p-2 text-foreground/60 transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
      >
        <ArrowDown className="h-5 w-5" />
      </button>
    </section>
  )
}
