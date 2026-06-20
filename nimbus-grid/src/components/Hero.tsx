import { useEffect, useRef } from "react"
import { motion } from "motion/react"
import { ArrowUpRight, Database, Activity } from "lucide-react"
import { ConsoleCard } from "./ConsoleCard"

export function Hero() {
  const iframeRef = useRef<HTMLIFrameElement>(null)

  // Per spec: keep the shader iframe matched to window aspect (capped 1422x800),
  // recomputed on load + debounced resize.
  useEffect(() => {
    const el = iframeRef.current
    if (!el) return
    let t = 0
    const resize = () => {
      let w = window.innerWidth
      let h = window.innerHeight + 110
      const ar = w / h
      if (w > 1422) {
        w = 1422
        h = Math.round(w / ar)
      }
      if (h > 800) {
        h = 800
        w = Math.round(h * ar)
      }
      el.style.width = `${w}px`
      el.style.height = `${h}px`
      el.src = `https://fragcoord.xyz/embed/c6zisyc6?viewport=${w}x${h}`
      const scale = Math.max(
        window.innerWidth / w,
        (window.innerHeight + 110) / h
      )
      el.style.setProperty("--shader-scale", String(scale))
    }
    const debounced = () => {
      window.clearTimeout(t)
      t = window.setTimeout(resize, 180)
    }
    resize()
    window.addEventListener("resize", debounced)
    return () => {
      window.removeEventListener("resize", debounced)
      window.clearTimeout(t)
    }
  }, [])

  return (
    <section
      id="top"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden"
    >
      {/* deepest plane: animated shader + fallback + veil */}
      <div className="shader-fallback" aria-hidden />
      <iframe
        ref={iframeRef}
        className="shader-bg"
        title="Nimbus Grid ambient shader"
        src="https://fragcoord.xyz/embed/c6zisyc6?viewport=1422x800"
        allow="autoplay; fullscreen"
        referrerPolicy="no-referrer"
        tabIndex={-1}
        aria-hidden
      />
      <div className="hero-veil" aria-hidden />

      {/* content grid */}
      <div className="mx-auto flex w-full max-w-[1180px] flex-1 flex-col px-4 pt-28 pb-16">
        {/* upper row: floating console card + small stat layers */}
        <div className="relative grid flex-1 items-start gap-8 lg:grid-cols-[auto_1fr]">
          <motion.div
            initial={{ opacity: 0, y: 30, rotateX: 8 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            style={{ perspective: 1000 }}
          >
            <ConsoleCard />
          </motion.div>

          {/* floating depth chips that overlap the console card edges */}
          <div className="pointer-events-none relative hidden lg:block">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.7 }}
              className="layer-card float-soft elev-3 parallax pointer-events-auto absolute right-2 top-2 flex items-center gap-3 rounded-2xl px-4 py-3"
              style={{
                transform:
                  "translate3d(calc(var(--px,0)*22px), calc(var(--py,0)*22px), 0)",
              }}
            >
              <span className="float-badge grid size-9 place-items-center rounded-xl bg-accent-2 text-bg">
                <Activity className="size-4" />
              </span>
              <div>
                <div className="mono text-[11px] uppercase tracking-widest text-muted">
                  Throughput
                </div>
                <div className="mono text-sm text-ink">4.8 GB/s · stable</div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.7 }}
              className="layer-card elev-4 parallax pointer-events-auto absolute right-16 top-32 flex items-center gap-3 rounded-2xl px-4 py-3"
              style={{
                transform:
                  "translate3d(calc(var(--px,0)*36px), calc(var(--py,0)*36px), 0)",
              }}
            >
              <span className="float-badge grid size-9 place-items-center rounded-xl border border-line bg-glass-strong text-accent-2">
                <Database className="size-4" />
              </span>
              <div>
                <div className="mono text-[11px] uppercase tracking-widest text-muted">
                  Pool · web-db-test
                </div>
                <div className="mono text-sm text-ink">8 TiB · encrypted-fast</div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* hero copy at bottom-left */}
        <div className="relative mt-10 max-w-2xl">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="eyebrow"
          >
            Secure cloud storage capacity
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.7 }}
            className="mt-4 max-w-[18ch] font-normal leading-[1] text-ink"
            style={{ fontSize: "clamp(29px, 3.5vw, 56px)" }}
          >
            Cloud space that scales with your business systems.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.7 }}
            className="mt-5 max-w-xl text-muted"
          >
            Nimbus Grid sells secure cloud storage capacity for companies that need
            fast onboarding, predictable throughput, and encrypted collaboration —
            layered across hot, warm and cold tiers in a single workspace.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.7 }}
            className="mt-7 flex flex-wrap items-center gap-3"
          >
            <a
              href="#contact"
              className="focus-ring elev-3 inline-flex items-center gap-2 rounded-full bg-accent-2 px-6 py-3 text-bg transition-transform hover:-translate-y-0.5"
              style={{ fontFamily: "var(--font-mono)", fontSize: 13 }}
            >
              Get Started <ArrowUpRight className="size-4" />
            </a>
            <a
              href="#technology"
              className="glass-pill focus-ring inline-flex items-center gap-2 rounded-full px-6 py-3 text-ink transition-all hover:brightness-110"
              style={{ fontFamily: "var(--font-mono)", fontSize: 13 }}
            >
              Explore the grid
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
