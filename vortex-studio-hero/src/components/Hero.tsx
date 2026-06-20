import { useEffect, useRef, useState } from "react"
import { motion, useMotionValue, useSpring, useTransform } from "motion/react"
import { ArrowUpRight, MoveDown, Sparkles } from "lucide-react"

/**
 * 3D & HYPERREALISM hero.
 * - perspective stage with mouse-tracked parallax (5 depth layers)
 * - floating extruded glass artifact rendered in real translateZ space
 * - physics-spring motion, metallic gold typography, realistic shadows
 */
export function Hero() {
  const stageRef = useRef<HTMLDivElement>(null)
  const [reduced, setReduced] = useState(false)

  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const spring = { stiffness: 85, damping: 19 }
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), { stiffness: 90, damping: 18 })
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-14, 14]), { stiffness: 90, damping: 18 })

  // parallax depth layers (px shift) — each hook called unconditionally
  const farX = useSpring(useTransform(mx, [-0.5, 0.5], [-14, 14]), spring)
  const farY = useSpring(useTransform(my, [-0.5, 0.5], [-12, 12]), spring)
  const midX = useSpring(useTransform(mx, [-0.5, 0.5], [-30, 30]), spring)
  const midY = useSpring(useTransform(my, [-0.5, 0.5], [-24, 24]), spring)
  const nearX = useSpring(useTransform(mx, [-0.5, 0.5], [-52, 52]), spring)
  const nearY = useSpring(useTransform(my, [-0.5, 0.5], [-40, 40]), spring)

  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReduced(m.matches)
    const onChange = () => setReduced(m.matches)
    m.addEventListener("change", onChange)
    return () => m.removeEventListener("change", onChange)
  }, [])

  useEffect(() => {
    if (reduced) return
    const el = stageRef.current
    if (!el) return
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      mx.set((e.clientX - r.left) / r.width - 0.5)
      my.set((e.clientY - r.top) / r.height - 0.5)
    }
    const onLeave = () => { mx.set(0); my.set(0) }
    el.addEventListener("pointermove", onMove)
    el.addEventListener("pointerleave", onLeave)
    return () => {
      el.removeEventListener("pointermove", onMove)
      el.removeEventListener("pointerleave", onLeave)
    }
  }, [reduced, mx, my])

  return (
    <section id="top" ref={stageRef} className="perspective-stage grain relative overflow-hidden px-4 pb-10 pt-32 md:pt-40">
      {/* depth layer: orbital wireframe rings (far) */}
      <motion.div
        style={reduced ? undefined : { x: farX, y: farY }}
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 size-[140vmin] -translate-x-1/2 -translate-y-1/2 opacity-[0.18]"
        aria-hidden
      >
        <div className="absolute inset-0 rounded-full border border-steel/50 [transform:rotateX(72deg)] animate-spin-slow" />
        <div className="absolute inset-[12%] rounded-full border border-gold/30 [transform:rotateX(72deg)_rotateZ(40deg)] animate-spin-slow" style={{ animationDirection: "reverse" }} />
        <div className="absolute inset-[26%] rounded-full border border-silver/20 [transform:rotateX(72deg)_rotateZ(80deg)] animate-spin-slow" />
      </motion.div>

      {/* depth layer: floating metallic shards (mid) */}
      <motion.div style={reduced ? undefined : { x: midX, y: midY }} className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div className="surface-extruded absolute left-[8%] top-[22%] size-16 rounded-2xl opacity-80 [transform:rotate(18deg)] animate-float-slow" />
        <div className="absolute right-[10%] top-[30%] size-10 rounded-full bg-gradient-to-b from-gold to-gold-deep shadow-gold animate-float-slow" style={{ animationDelay: "1.4s" }} />
        <div className="panel-glass absolute bottom-[16%] left-[14%] size-12 rounded-xl [transform:rotate(-14deg)] animate-float-slow" style={{ animationDelay: "2.1s" }} />
      </motion.div>

      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        {/* ---- copy column ---- */}
        <div className="relative z-10 mx-auto max-w-xl text-center lg:mx-0 lg:text-left">
          <motion.p
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-mono mb-5 inline-flex items-center gap-2 rounded-full border border-silver/15 bg-navy-700/60 px-3.5 py-1.5 text-xs text-fog backdrop-blur"
          >
            <Sparkles className="size-3.5 text-gold" />
            The creative studio of Viktor Oddy
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-[2.6rem] font-semibold leading-[1.04] tracking-tight text-silver-bright sm:text-6xl lg:text-[4.1rem]"
          >
            Build the <span className="text-gold-leaf text-glow-gold">next wave,</span>
            <br />
            the <span className="italic text-silver-leaf">bold way.</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto mt-6 flex max-w-md flex-col gap-4 text-[0.95rem] leading-relaxed text-fog lg:mx-0"
          >
            <p>
              I spent seven years at <span className="text-silver-bright">Apple</span> crafting products used by over a
              billion people. I founded Vortex Studio to bring that same level of thinking to innovators shaping what
              comes next.
            </p>
            <p>
              The studio is deliberately small. I guide the creative vision on every project, backed by a veteran design
              crew that moves fast without cutting corners.
            </p>
            <p className="text-silver-bright">
              Projects start at <span className="text-gold-leaf font-semibold">$5,000</span> per month.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.46, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex flex-col items-center gap-3 sm:flex-row lg:items-start"
          >
            <a
              href="#contact"
              className="shadow-gold group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-b from-gold via-gold to-gold-deep px-7 py-3.5 text-sm font-semibold text-[#1a1300] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
            >
              Start a chat
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href="#work"
              className="surface-extruded inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-silver-bright transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 cursor-pointer"
            >
              View projects
            </a>
          </motion.div>
        </div>

        {/* ---- 3D artifact column (near depth, real translateZ) ---- */}
        <motion.div
          style={reduced ? undefined : { x: nearX, y: nearY }}
          className="relative z-10 hidden justify-self-center lg:block"
        >
          <motion.div
            style={reduced ? undefined : { rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
            className="preserve-3d relative"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="panel-glass preserve-3d relative h-[26rem] w-[22rem] rounded-[1.8rem] p-6"
            >
              {/* extruded inner plate, pushed forward in Z */}
              <div className="surface-extruded flex h-full flex-col justify-between rounded-2xl p-5" style={{ transform: "translateZ(40px)" }}>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-fog">render · 003</span>
                  <span className="size-2.5 rounded-full bg-gold shadow-gold" />
                </div>

                <div className="space-y-3" style={{ transform: "translateZ(28px)" }}>
                  <div className="ring-emboss mx-auto grid size-24 place-items-center rounded-2xl bg-gradient-to-br from-steel to-navy">
                    <div className="size-14 rounded-xl bg-gradient-to-b from-gold to-gold-deep shadow-gold animate-float-slow" />
                  </div>
                  <p className="text-center font-display text-lg text-silver-bright">Hyperreal Hero</p>
                  <p className="text-center font-mono text-[11px] text-fog">PBR · 5-layer parallax · 400ms</p>
                </div>

                <div className="grid grid-cols-3 gap-2" style={{ transform: "translateZ(18px)" }}>
                  {["depth", "light", "motion"].map((t) => (
                    <div key={t} className="rounded-lg border border-silver/10 bg-navy/50 px-2 py-2 text-center font-mono text-[10px] uppercase tracking-wide text-fog">
                      {t}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* contact shadow on the stage floor */}
            <div className="absolute -bottom-8 left-1/2 h-10 w-[70%] -translate-x-1/2 rounded-[50%] bg-black/60 blur-2xl" aria-hidden />
          </motion.div>
        </motion.div>
      </div>

      <a href="#work" className="mx-auto mt-14 flex w-fit items-center gap-2 font-mono text-xs text-fog transition-colors hover:text-gold cursor-pointer">
        <MoveDown className="size-4 animate-bounce" /> scroll to enter the studio
      </a>
    </section>
  )
}
