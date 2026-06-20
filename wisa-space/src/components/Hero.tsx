import { useRef } from "react"
import { motion, useMotionValue, useSpring, useTransform } from "motion/react"
import { Satellite, Radar, Activity, ArrowUpRight, Globe2 } from "lucide-react"

export function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 60, damping: 18 })
  const sy = useSpring(my, { stiffness: 60, damping: 18 })

  // depth parallax: nearer layers move more than far ones
  const farX = useTransform(sx, [-0.5, 0.5], [-10, 10])
  const farY = useTransform(sy, [-0.5, 0.5], [-8, 8])
  const midX = useTransform(sx, [-0.5, 0.5], [-22, 22])
  const midY = useTransform(sy, [-0.5, 0.5], [-16, 16])
  const nearX = useTransform(sx, [-0.5, 0.5], [-40, 40])
  const nearY = useTransform(sy, [-0.5, 0.5], [-30, 30])

  const onMove = (e: React.MouseEvent) => {
    const r = ref.current?.getBoundingClientRect()
    if (!r) return
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }
  const onLeave = () => {
    mx.set(0)
    my.set(0)
  }

  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <section
      id="top"
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="relative mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center px-4 pb-20 pt-32 sm:px-6"
      style={{ perspective: 1200 }}
    >
      {/* ambient orbit glow behind everything */}
      <motion.div
        style={{ x: farX, y: farY }}
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 -translate-x-1/2 -translate-y-1/2"
        aria-hidden
      >
        <div className="size-[620px] max-w-[92vw] rounded-full border border-white/10 [mask-image:radial-gradient(circle,black,transparent_72%)]" />
        <div className="absolute inset-10 rounded-full border border-white/[0.06]" />
        <div
          className="absolute left-1/2 top-1/2 size-[420px] max-w-[80vw] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-70 blur-[2px]"
          style={{
            background:
              "conic-gradient(from 0deg, transparent, rgba(46,139,255,0.28), transparent 40%, rgba(157,123,255,0.24), transparent 75%, rgba(87,242,200,0.22), transparent)",
            animation: "orbit-spin 26s linear infinite",
          }}
        />
      </motion.div>

      <motion.span
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="glass mb-7 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-[var(--color-ink-dim)]"
      >
        <span className="relative flex size-2">
          <span
            className="absolute inline-flex size-full rounded-full bg-[var(--color-system-cyan)]"
            style={{ animation: "pulse-ring 2.4s ease-out infinite" }}
          />
          <span className="relative inline-flex size-2 rounded-full bg-[var(--color-system-cyan)]" />
        </span>
        Spatial mission control · now in early access
      </motion.span>

      <motion.h1
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
        className="text-center font-display text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl md:text-7xl"
      >
        <span className="text-[var(--color-ink)]">Fly your fleet</span>
        <br />
        <span className="text-gradient">in spatial space.</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="mt-6 max-w-xl text-center text-base leading-relaxed text-[var(--color-ink-dim)] sm:text-lg"
      >
        WISA is the spatial operating system for space-tech teams. Pin live
        satellites to your field of view, pull telemetry close, and command
        entire constellations with a glance.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="mt-9 flex flex-col items-center gap-3 sm:flex-row"
      >
        <button
          onClick={() => go("#contact")}
          className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-[var(--color-system-blue)] px-7 py-3.5 text-sm font-semibold text-white glow-blue transition-transform duration-300 hover:scale-[1.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-ring)]"
        >
          Request access
          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
        <button
          onClick={() => go("#platform")}
          className="glass gaze inline-flex cursor-pointer items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-[var(--color-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-ring)]"
        >
          Explore the platform
        </button>
      </motion.div>

      {/* Floating spatial windows — the depth showpiece */}
      <div className="pointer-events-none relative mt-16 hidden h-[260px] w-full max-w-4xl md:block">
        <motion.div
          style={{ x: nearX, y: nearY, rotateX: -6, rotateY: 8 }}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="glass-strong glass-sheen gaze pointer-events-auto absolute left-2 top-4 w-64 rounded-[var(--radius-window)] p-5 float"
        >
          <div className="flex items-center justify-between">
            <span className="grid size-9 place-items-center rounded-full bg-[var(--color-system-blue)]/20 text-[var(--color-system-cyan)]">
              <Satellite className="size-5" />
            </span>
            <span className="text-xs font-medium text-[var(--color-system-mint)]">
              ● nominal
            </span>
          </div>
          <p className="mt-4 text-2xl font-semibold text-[var(--color-ink)]">
            1,284
          </p>
          <p className="text-xs text-[var(--color-ink-faint)]">craft tracked</p>
        </motion.div>

        <motion.div
          style={{ x: midX, y: midY, rotateX: -4, rotateY: -6 }}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="glass-strong glass-sheen gaze pointer-events-auto absolute right-2 top-0 w-72 rounded-[var(--radius-window)] p-5"
        >
          <div className="flex items-center gap-2 text-[var(--color-ink-dim)]">
            <Radar className="size-4 text-[var(--color-system-cyan)]" />
            <span className="text-xs font-medium">Telemetry · WISA-7</span>
          </div>
          <div className="mt-4 flex items-end gap-1.5">
            {[40, 70, 52, 88, 64, 96, 58, 80, 46, 74].map((h, i) => (
              <span
                key={i}
                className="w-2.5 rounded-full bg-gradient-to-t from-[var(--color-system-blue)] to-[var(--color-system-cyan)]"
                style={{ height: `${h}px` }}
              />
            ))}
          </div>
          <p className="mt-3 text-xs text-[var(--color-ink-faint)]">
            downlink · 412ms sync
          </p>
        </motion.div>

        <motion.div
          style={{ x: farX, y: farY, rotateX: -3, rotateY: 3 }}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="glass gaze pointer-events-auto absolute left-1/2 top-24 w-60 -translate-x-1/2 rounded-[var(--radius-window)] p-5"
        >
          <div className="flex items-center gap-2 text-[var(--color-ink-dim)]">
            <Globe2 className="size-4 text-[var(--color-system-violet)]" />
            <span className="text-xs font-medium">Mission Globe</span>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-1.5">
            {Array.from({ length: 9 }).map((_, i) => (
              <span
                key={i}
                className="aspect-square rounded-md"
                style={{
                  background: `rgba(87,242,200,${0.12 + (i % 4) * 0.16})`,
                }}
              />
            ))}
          </div>
          <div className="mt-3 flex items-center gap-1.5 text-[10px] text-[var(--color-ink-faint)]">
            <Activity className="size-3" /> 9.6k passes / day
          </div>
        </motion.div>
      </div>
    </section>
  )
}
