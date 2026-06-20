import { motion } from "motion/react"
import { ArrowRight, PlayCircle, Sparkles, Activity, Cpu, Boxes } from "lucide-react"
import { Button } from "@/components/ui/button"
import { STATS } from "@/data"

const EASE = [0.2, 0, 0, 1] as const

export default function Hero() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <section
      id="top"
      className="md3-mesh relative overflow-hidden px-4 pb-20 pt-28 sm:px-6 sm:pt-32 lg:pb-28 lg:pt-40"
    >
      <div className="md3-grain pointer-events-none absolute inset-0 opacity-60" />
      {/* floating tonal blobs */}
      <div className="pointer-events-none absolute -left-24 top-24 size-72 rounded-full bg-[var(--color-primary-container)] opacity-50 blur-3xl md3-float" />
      <div
        className="pointer-events-none absolute -right-20 bottom-10 size-80 rounded-full bg-[var(--color-tertiary-container)] opacity-50 blur-3xl md3-float"
        style={{ animationDelay: "2s" }}
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.05fr_1fr]">
        {/* ---- copy ---- */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="md3-state inline-flex items-center gap-2 rounded-full bg-[var(--color-secondary-container)] px-4 py-1.5 text-sm font-medium text-[var(--color-on-secondary-container)]"
          >
            <Sparkles className="size-4" />
            Automation machines, tonally simple
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.06, ease: EASE }}
            className="mt-6 text-[2.75rem] font-extrabold leading-[1.04] tracking-tight text-[var(--color-on-background)] sm:text-6xl lg:text-[4.25rem]"
            style={{ fontVariationSettings: '"opsz" 120' }}
          >
            Machines that
            <br />
            <span className="bg-gradient-to-r from-[var(--color-primary)] via-[#7e6bd6] to-[var(--color-tertiary)] bg-clip-text text-transparent">
              run the line
            </span>{" "}
            for you.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.14, ease: EASE }}
            className="mt-6 max-w-lg text-lg leading-relaxed text-[var(--color-on-surface-variant)]"
          >
            Atria builds adaptive automation cells that teach themselves your
            parts — orchestrated from one calm, tactile control plane. Drop one
            in today and run validated cycles by afternoon.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22, ease: EASE }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Button size="lg" variant="filled" onClick={() => go("#contact")}>
              Request a demo
              <ArrowRight className="size-5" />
            </Button>
            <Button size="lg" variant="tonal" onClick={() => go("#showcase")}>
              <PlayCircle className="size-5" />
              Watch a cell
            </Button>
          </motion.div>

          {/* stats */}
          <motion.dl
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: EASE }}
            className="mt-12 grid max-w-lg grid-cols-2 gap-3 sm:grid-cols-4"
          >
            {STATS.map((s) => (
              <div
                key={s.label}
                className="rounded-[20px] bg-[var(--color-surface-container-lowest)]/80 px-4 py-3 md3-elev-1 backdrop-blur-sm"
              >
                <dt className="font-mono text-xl font-semibold text-[var(--color-primary)]">
                  {s.value}
                </dt>
                <dd className="mt-0.5 text-xs text-[var(--color-on-surface-variant)]">
                  {s.label}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* ---- showpiece tonal machine card ---- */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.12, ease: EASE }}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="relative overflow-hidden rounded-[28px] bg-[var(--color-surface-container-lowest)] p-6 md3-elev-4">
            {/* header row */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-2xl bg-[var(--color-primary)] text-[var(--color-on-primary)]">
                  <Cpu className="size-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-[var(--color-on-surface)]">
                    Atria Cell M1
                  </p>
                  <p className="text-xs text-[var(--color-on-surface-variant)]">
                    Assembly · Bay 04
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-tertiary-container)] px-3 py-1 text-xs font-medium text-[var(--color-on-tertiary-container)]">
                <span className="relative flex size-2">
                  <span className="md3-pulse-ring absolute inline-flex size-full rounded-full bg-[var(--color-tertiary)]" />
                  <span className="relative inline-flex size-2 rounded-full bg-[var(--color-tertiary)]" />
                </span>
                Running
              </span>
            </div>

            {/* the machine visual: orbiting tonal rings + arm */}
            <div className="relative my-6 grid h-56 place-items-center overflow-hidden rounded-[24px] bg-[var(--color-primary-container)]">
              <div className="absolute size-44 rounded-full border-2 border-dashed border-[var(--color-primary)]/30 md3-spin-slow" />
              <div
                className="absolute size-32 rounded-full border-2 border-[var(--color-tertiary)]/40 md3-spin-slow"
                style={{ animationDirection: "reverse", animationDuration: "18s" }}
              />
              <div className="md3-float grid size-24 place-items-center rounded-[28px] bg-[var(--color-primary)] text-[var(--color-on-primary)] md3-elev-3">
                <Boxes className="size-11" strokeWidth={1.7} />
              </div>
              {/* tonal chips floating */}
              <span className="absolute left-4 top-4 rounded-full bg-[var(--color-surface-container-lowest)]/90 px-3 py-1 font-mono text-[0.7rem] font-medium text-[var(--color-primary)] md3-elev-1">
                12 kg
              </span>
              <span className="absolute bottom-4 right-4 rounded-full bg-[var(--color-surface-container-lowest)]/90 px-3 py-1 font-mono text-[0.7rem] font-medium text-[var(--color-tertiary)] md3-elev-1">
                900 mm
              </span>
            </div>

            {/* live telemetry bars */}
            <div className="space-y-3">
              {[
                { label: "Availability", val: 99, color: "var(--color-primary)" },
                { label: "Performance", val: 94, color: "var(--color-tertiary)" },
                { label: "Quality", val: 99, color: "var(--color-secondary)" },
              ].map((b, i) => (
                <div key={b.label}>
                  <div className="mb-1 flex justify-between text-xs">
                    <span className="text-[var(--color-on-surface-variant)]">
                      {b.label}
                    </span>
                    <span className="font-mono font-medium text-[var(--color-on-surface)]">
                      {b.val}%
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-[var(--color-surface-container-high)]">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ backgroundColor: b.color }}
                      initial={{ width: 0 }}
                      animate={{ width: `${b.val}%` }}
                      transition={{ duration: 1, delay: 0.5 + i * 0.15, ease: EASE }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 flex items-center gap-2 rounded-full bg-[var(--color-secondary-container)] px-4 py-2.5 text-sm text-[var(--color-on-secondary-container)]">
              <Activity className="size-4" />
              <span className="font-medium">OEE 92.4%</span>
              <span className="text-[var(--color-on-surface-variant)]">
                · 11,820 cycles today
              </span>
            </div>
          </div>

          {/* FAB-style accent, MD3 tertiary */}
          <div className="absolute -bottom-5 -left-5 grid size-16 place-items-center rounded-[20px] bg-[var(--color-tertiary)] text-[var(--color-on-tertiary)] md3-elev-3 md3-float" style={{ animationDelay: "1s" }}>
            <Sparkles className="size-7" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
