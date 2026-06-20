import { motion, useReducedMotion } from "motion/react"
import { ArrowRight, Sprout, Droplets, Satellite } from "lucide-react"
import { LeafMark } from "./Leaf"

export function Hero() {
  const reduce = useReducedMotion()

  return (
    <section
      id="top"
      className="grain relative isolate overflow-hidden px-4 pt-32 pb-20 sm:px-6 sm:pt-40 lg:pb-28"
    >
      {/* layered organic blob field background */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="blob absolute -left-32 -top-10 size-[34rem] bg-moss/20 blur-3xl animate-drift" />
        <div className="blob-2 absolute -right-40 top-24 size-[40rem] bg-sky/25 blur-3xl animate-drift [animation-delay:-8s]" />
        <div className="blob absolute -bottom-40 left-1/3 size-[36rem] bg-earth/15 blur-3xl animate-drift [animation-delay:-14s]" />
        {/* faint topographic / contour rings */}
        <svg
          className="absolute inset-0 h-full w-full opacity-[0.12]"
          preserveAspectRatio="xMidYMid slice"
          viewBox="0 0 1200 800"
        >
          <g fill="none" stroke="#1e5631" strokeWidth="1.2">
            <path d="M-100 620 C 250 540 420 700 700 600 S 1100 520 1320 600" />
            <path d="M-100 680 C 250 600 420 760 700 660 S 1100 580 1320 660" />
            <path d="M-100 560 C 250 480 420 640 700 540 S 1100 460 1320 540" />
            <path d="M-100 500 C 250 420 420 580 700 480 S 1100 400 1320 480" />
          </g>
        </svg>
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
        {/* copy column */}
        <div>
          <motion.span
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.34, 1.2, 0.34, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-moss/30 bg-moss/12 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-leaf"
          >
            <LeafMark className="size-4 animate-sway" fill="#2f6b3a" />
            Regenerative agritech
          </motion.span>

          <motion.h1
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08, ease: [0.34, 1.2, 0.34, 1] }}
            className="mt-6 font-serif text-5xl leading-[1.02] tracking-tight text-bark text-balance sm:text-6xl lg:text-7xl"
          >
            Smart farming that{" "}
            <span className="relative whitespace-nowrap text-forest">
              grows
              <svg
                className="absolute -bottom-2 left-0 w-full text-clay"
                viewBox="0 0 200 16"
                fill="none"
                aria-hidden
              >
                <path
                  d="M3 11C44 5 92 4 130 7c25 2 47 4 66 1"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>{" "}
            with the land.
          </motion.h1>

          <motion.p
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.16, ease: [0.34, 1.2, 0.34, 1] }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-soil/90 text-pretty"
          >
            Acreage reads your soil, water and canopy in real time, then hands
            you a calm dawn plan for every block. More yield from every acre —
            while the ground beneath grows richer each season.
          </motion.p>

          <motion.div
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.24, ease: [0.34, 1.2, 0.34, 1] }}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <a
              href="#contact"
              className="group inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-forest px-7 py-3.5 text-base font-semibold text-cream shadow-[0_18px_40px_-14px_rgba(30,86,49,0.85)] transition-all hover:bg-leaf hover:shadow-[0_22px_48px_-14px_rgba(30,86,49,0.95)] active:scale-[0.97]"
            >
              Plant your first probes
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#how"
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-earth/35 bg-paper/70 px-7 py-3.5 text-base font-semibold text-soil backdrop-blur-sm transition-all hover:border-earth hover:bg-paper active:scale-[0.97]"
            >
              See how it works
            </a>
          </motion.div>

          <motion.dl
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.32, ease: [0.34, 1.2, 0.34, 1] }}
            className="mt-12 flex flex-wrap gap-x-10 gap-y-5"
          >
            {[
              { k: "31%", v: "more yield" },
              { k: "42%", v: "less water" },
              { k: "2.4M", v: "acres listening" },
            ].map((s) => (
              <div key={s.k}>
                <dt className="font-serif text-3xl font-semibold text-forest">
                  {s.k}
                </dt>
                <dd className="text-sm text-muted-foreground">{s.v}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* living field card */}
        <motion.div
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 40, rotate: -2 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.34, 1.2, 0.34, 1] }}
          className="relative mx-auto w-full max-w-md"
        >
          {/* organic frame */}
          <div className="blob absolute -inset-6 -z-10 bg-gradient-to-br from-moss/30 via-sky/25 to-earth/20 blur-2xl animate-breathe" />

          <div className="relative overflow-hidden rounded-[2rem] border border-border bg-paper shadow-[0_30px_70px_-24px_rgba(30,86,49,0.45)]">
            {/* canopy "sky" header */}
            <div className="relative h-40 overflow-hidden bg-gradient-to-b from-sky/60 to-moss/40">
              <div className="grain absolute inset-0" />
              {/* sun */}
              <div className="absolute right-6 top-5 size-12 rounded-full bg-bloom/80 blur-[2px] animate-breathe" />
              {/* rolling hills */}
              <svg
                className="absolute bottom-0 w-full"
                viewBox="0 0 400 120"
                preserveAspectRatio="none"
                aria-hidden
              >
                <path
                  d="M0 80 C 80 50 130 95 200 70 S 330 45 400 78 L400 120 L0 120 Z"
                  fill="#4f7942"
                />
                <path
                  d="M0 96 C 90 72 150 108 230 86 S 350 70 400 96 L400 120 L0 120 Z"
                  fill="#2f6b3a"
                />
              </svg>
              <span className="absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-paper/85 px-3 py-1 text-[11px] font-semibold text-forest backdrop-blur">
                <span className="size-1.5 animate-breathe rounded-full bg-leaf" />
                North Field · live
              </span>
            </div>

            <div className="space-y-4 p-5">
              <ReadingRow
                icon={Droplets}
                label="Soil moisture"
                value="68%"
                pct={68}
                color="#5b9bb0"
              />
              <ReadingRow
                icon={Sprout}
                label="Canopy vigour"
                value="High"
                pct={84}
                color="#4f7942"
              />
              <ReadingRow
                icon={Satellite}
                label="Regen score"
                value="A−"
                pct={91}
                color="#b5651d"
              />

              <div className="vein my-1" />

              <div className="rounded-2xl bg-moss/10 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-leaf">
                  Dawn plan · today
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-soil">
                  Hold irrigation on Blocks 3–5; the soil is holding rain well.
                  Scout the south hedgerow — ladybird counts are climbing.
                </p>
              </div>
            </div>
          </div>

          {/* floating seed badge */}
          <div className="absolute -bottom-5 -left-5 flex items-center gap-2 rounded-2xl border border-border bg-paper px-4 py-3 shadow-soft">
            <span className="grid size-9 place-items-center rounded-xl bg-moss/15 text-leaf">
              <Sprout className="size-5" />
            </span>
            <div className="leading-tight">
              <p className="text-sm font-semibold text-bark">+0.4 t/ha</p>
              <p className="text-[11px] text-muted-foreground">vs. last season</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function ReadingRow({
  icon: Icon,
  label,
  value,
  pct,
  color,
}: {
  icon: React.ComponentType<{ className?: string }>
  label: string
  value: string
  pct: number
  color: string
}) {
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between text-sm">
        <span className="inline-flex items-center gap-2 text-soil">
          <Icon className="size-4 text-muted-foreground" />
          {label}
        </span>
        <span className="font-semibold text-bark">{value}</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-muted">
        <motion.div
          className="h-full rounded-full"
          style={{ backgroundColor: color }}
          initial={{ width: 0 }}
          whileInView={{ width: `${pct}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease: [0.34, 1.2, 0.34, 1] }}
        />
      </div>
    </div>
  )
}
