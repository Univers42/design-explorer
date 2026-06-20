import { useEffect, useRef, useState } from "react"
import { motion, useInView } from "motion/react"
import { Reveal } from "./Reveal"
import { TRACK } from "@/data"

function CountUp({ to, suffix, display }: { to: number; suffix: string; display?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: "-60px" })
  const [val, setVal] = useState(0)
  const decimals = to % 1 !== 0 ? 1 : 0

  useEffect(() => {
    if (!inView) return
    if (display !== undefined) return
    let raf = 0
    const start = performance.now()
    const dur = 1400
    const tick = (now: number) => {
      const t = Math.min((now - start) / dur, 1)
      const eased = 1 - Math.pow(1 - t, 3)
      setVal(to * eased)
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, to, display])

  return (
    <span ref={ref}>
      {display !== undefined ? display : val.toFixed(decimals)}
      {suffix}
    </span>
  )
}

export function TrackRecord() {
  return (
    <section id="track" className="relative overflow-hidden py-24 sm:py-32">
      <div className="absolute inset-0 -z-10 bg-navy-950/50" />
      <div className="aurora aurora-gold opacity-25" style={{ right: "auto", left: "40%" }} />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-gold-400">
              Track record
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-steel-100 sm:text-5xl">
              Returns you can <span className="gold-text">stand on</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-steel-300">
              Audited, realised and reported. Numbers from a strategy built to survive every
              part of the cycle.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TRACK.map((t, i) => (
            <motion.div
              key={t.label}
              initial={{ opacity: 0, y: 28, rotateX: 18 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="panel-3d stage rounded-3xl p-7 text-center"
            >
              <div className="font-display text-5xl font-extrabold gold-text">
                <CountUp to={t.value} suffix={t.suffix} display={t.display} />
              </div>
              <p className="mt-3 font-display text-base font-bold text-steel-100">{t.label}</p>
              <p className="mt-1 text-xs text-steel-400">{t.note}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
