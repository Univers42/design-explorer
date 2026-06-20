import { useEffect, useRef, useState } from "react"
import { motion } from "motion/react"
import { ArrowRight, Layers, ShieldCheck, Activity, Cloud } from "lucide-react"
import { VideoBg } from "./VideoBg"
import { TRUSTED } from "@/data"

function NotchedButton({
  children,
  onClick,
}: {
  children: React.ReactNode
  onClick?: () => void
}) {
  return (
    <button
      onClick={onClick}
      className="notched-btn group inline-flex items-center gap-3 rounded-xl px-7 py-4 font-akshar text-sm uppercase tracking-[0.08em]"
    >
      {/* 8 corner decorations, inset 4px */}
      <span className="corner left-1 top-1" />
      <span className="corner right-1 top-1" />
      <span className="corner left-1 bottom-1" />
      <span className="corner right-1 bottom-1" />
      <span className="corner left-1 top-1 h-2.5 w-px" />
      <span className="corner right-1 top-1 h-2.5 w-px" />
      <span className="corner left-1 bottom-1 h-2.5 w-px" />
      <span className="corner right-1 bottom-1 h-2.5 w-px" />
      {children}
      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
    </button>
  )
}

export function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  // parallax: mouse moves the floating planes at different depths
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width - 0.5
      const y = (e.clientY - r.top) / r.height - 0.5
      setTilt({ x, y })
    }
    el.addEventListener("mousemove", onMove)
    return () => el.removeEventListener("mousemove", onMove)
  }, [])

  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  const layer = (depth: number) => ({
    transform: `translate3d(${tilt.x * depth}px, ${tilt.y * depth}px, 0)`,
  })

  return (
    <section
      id="home"
      ref={ref}
      className="perspective relative flex min-h-screen flex-col overflow-hidden"
    >
      {/* deepest plane: video / animated gradient */}
      <VideoBg />
      {/* tint layers for legibility (stacked planes) */}
      <div className="absolute inset-0 bg-primary/55" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,18,38,0.5)_0%,transparent_30%,rgba(8,18,38,0.65)_100%)]" />
      {/* far decorative grid plane */}
      <div className="grid-plane absolute inset-0 opacity-[0.12]" />

      {/* content plane */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 pt-28 sm:px-6 sm:pt-32 lg:pt-36">
        <div className="grid flex-1 items-center gap-10 lg:grid-cols-12">
          {/* left: copy */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 backdrop-blur-md"
            >
              <Layers className="size-3.5 text-[var(--color-accent-2)]" />
              <span className="font-akshar text-xs uppercase tracking-[0.18em] text-white/85">
                Enterprise IT Solutions
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-3xl font-akshar text-4xl font-medium leading-[1.04] tracking-[-0.03em] text-white md:text-5xl lg:text-6xl"
            >
              We drive companies beyond their{" "}
              <span className="bg-[linear-gradient(120deg,#bfe0ff_0%,#6db7ff_45%,#15c8e0_100%)] bg-clip-text text-transparent">
                biggest obstacles
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-xl font-akshar text-lg text-white/80 md:text-xl"
            >
              Accelerating growth through IT strategy, digital innovation, and
              custom-built technology platforms.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <NotchedButton onClick={() => go("#contact")}>
                Start your journey
              </NotchedButton>
              <button
                onClick={() => go("#solutions")}
                className="rounded-xl border border-white/25 bg-white/5 px-6 py-4 font-akshar text-sm uppercase tracking-[0.08em] text-white/90 backdrop-blur-md transition-all hover:bg-white/15"
              >
                Explore solutions
              </button>
            </motion.div>
          </div>

          {/* right: stacked floating dimensional cards */}
          <div className="relative hidden h-[420px] lg:col-span-5 lg:block">
            {/* base plane */}
            <motion.div
              style={layer(14)}
              initial={{ opacity: 0, y: 40, rotateX: 8 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="absolute right-2 top-10 w-72 rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-xl elev-4"
            >
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xl bg-[var(--color-accent)]/90 text-white elev-2">
                  <Cloud className="size-5" />
                </span>
                <div>
                  <p className="font-akshar text-sm font-medium text-white">
                    Cloud Platform
                  </p>
                  <p className="text-xs text-white/60">12 regions · live</p>
                </div>
              </div>
              <div className="mt-4 space-y-2">
                {[78, 54, 91].map((w, i) => (
                  <div key={i} className="h-2 rounded-full bg-white/10">
                    <div
                      className="h-2 rounded-full bg-[linear-gradient(90deg,#1f6feb,#15c8e0)]"
                      style={{ width: `${w}%` }}
                    />
                  </div>
                ))}
              </div>
            </motion.div>

            {/* mid plane — overlaps the base, higher elevation */}
            <motion.div
              style={layer(28)}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="animate-float-slow absolute left-0 top-40 w-64 rounded-2xl border border-white/20 bg-white/90 p-5 elev-4"
            >
              <div className="flex items-center justify-between">
                <span className="grid size-10 place-items-center rounded-xl bg-primary text-white elev-2">
                  <Activity className="size-5" />
                </span>
                <span className="rounded-full bg-success/10 px-2 py-0.5 text-xs font-semibold text-success">
                  99.99%
                </span>
              </div>
              <p className="mt-3 font-akshar text-2xl font-semibold text-foreground">
                Uptime SLA
              </p>
              <p className="text-xs text-muted-foreground">
                Layered observability, zero downtime
              </p>
            </motion.div>

            {/* near plane — topmost, smallest, floats most */}
            <motion.div
              style={layer(46)}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="animate-float-slower absolute bottom-2 right-6 flex items-center gap-3 rounded-2xl border border-white/20 bg-[var(--color-accent)] px-4 py-3 text-white elev-4"
            >
              <ShieldCheck className="size-6" />
              <div className="leading-tight">
                <p className="font-akshar text-sm font-semibold">SOC 2 · ISO 27001</p>
                <p className="text-xs text-white/80">Secure by every layer</p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* trusted-by — a raised footer plane on the hero */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mb-8 mt-12 border-t border-white/15 pt-6"
        >
          <p className="font-akshar text-xs uppercase tracking-[0.12em] text-white/55">
            Trusted by leading innovators worldwide
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-x-10 gap-y-3">
            {TRUSTED.map((b) => (
              <span
                key={b}
                className="text-lg font-bold tracking-wide text-white opacity-50 transition-opacity hover:opacity-90 md:text-2xl"
              >
                {b}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
