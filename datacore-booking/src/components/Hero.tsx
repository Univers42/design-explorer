import { motion } from "motion/react"
import {
  ArrowRight,
  Sparkles,
  CalendarDays,
  CreditCard,
  Star,
  Check,
} from "lucide-react"
import { VideoTile } from "./VideoTile"

const ease = [0.22, 1, 0.36, 1] as const

function Tile({
  children,
  className = "",
  delay = 0,
  hover = true,
}: {
  children: React.ReactNode
  className?: string
  delay?: number
  hover?: boolean
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, delay, ease }}
      className={`bento ${hover ? "bento-hover" : ""} ${className}`}
    >
      {children}
    </motion.div>
  )
}

export function Hero() {
  return (
    <section id="top" className="relative pt-28 pb-12 sm:pt-32 sm:pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* THE BENTO HERO GRID */}
        <div className="grid auto-rows-[minmax(0,auto)] grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:grid-rows-[auto_auto]">
          {/* Headline tile — 2x2 hero box */}
          <Tile
            className="col-span-2 row-span-2 flex flex-col justify-between gap-6 p-6 sm:p-8 lg:p-10"
            delay={0.02}
            hover={false}
          >
            <div className="tile-grid" />
            <div className="relative">
              {/* glassmorphism tagline pill (spec) */}
              <div className="glass-pill inline-flex h-[38px] items-center gap-2 rounded-[10px] px-2 pr-3">
                <span className="rounded-md bg-primary px-1.5 py-0.5 font-cabin text-[11px] font-bold uppercase tracking-wide text-white">
                  New
                </span>
                <span className="pill text-sm font-medium text-white/90">
                  Say hello to Datacore v3.2
                </span>
              </div>

              <h1 className="mt-6 font-serif text-[2.75rem] leading-[1.04] tracking-tight text-foreground sm:text-6xl lg:text-[5rem]">
                Book your perfect stay{" "}
                <span className="italic text-primary-soft"> and </span>
                hassle&#8209;free
              </h1>

              <p className="mt-5 max-w-[40ch] font-body text-base text-muted-foreground sm:text-lg">
                Discover handpicked hotels, resorts and stays — every booking
                tool laid out in one beautiful modular dashboard. Exclusive
                deals, instant booking, 24/7 support.
              </p>
            </div>

            <div className="relative flex flex-col gap-3 sm:flex-row">
              <a
                href="#contact"
                className="group inline-flex items-center justify-center gap-2 rounded-[14px] bg-primary px-6 py-3.5 font-cabin text-base font-semibold text-primary-foreground shadow-[0_16px_40px_-14px_rgba(123,57,252,0.95)] transition-all hover:bg-primary-soft hover:-translate-y-0.5 cursor-pointer"
              >
                Book a free demo
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#features"
                className="inline-flex items-center justify-center gap-2 rounded-[14px] border border-border-strong bg-secondary px-6 py-3.5 font-cabin text-base font-semibold text-secondary-foreground transition-colors hover:bg-[#352a52] cursor-pointer"
              >
                Get started now
              </a>
            </div>
          </Tile>

          {/* Video tile — 2x1 showpiece */}
          <Tile className="col-span-2 row-span-1 min-h-[220px] sm:min-h-[260px]" delay={0.08}>
            <VideoTile className="absolute inset-0" />
            <div className="relative z-10 flex h-full flex-col justify-end p-5 sm:p-6">
              <span className="mono-label text-[11px] text-white/70">
                live preview
              </span>
              <p className="mt-1 font-serif text-2xl leading-tight text-white sm:text-3xl">
                Watch a stay get booked in real time
              </p>
            </div>
            {/* floating glass stat chip */}
            <div className="glass-pill absolute right-4 top-4 z-10 flex items-center gap-2 rounded-xl px-3 py-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-mint" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-mint" />
              </span>
              <span className="font-mono text-xs text-white">+128 today</span>
            </div>
          </Tile>

          {/* Accent CTA tile — 1x1 purple */}
          <Tile className="col-span-1 row-span-1 bento-accent flex flex-col justify-between p-5" delay={0.14}>
            <Sparkles className="h-7 w-7 text-white" />
            <div>
              <div className="font-serif text-3xl leading-none text-white">38%</div>
              <p className="mt-1 font-body text-sm text-white/85">
                fewer no-shows with smart reminders
              </p>
            </div>
          </Tile>

          {/* Rating tile — 1x1 */}
          <Tile className="col-span-1 row-span-1 bento-2 flex flex-col justify-between p-5" delay={0.2}>
            <div className="flex gap-0.5 text-gold">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <div>
              <div className="font-sans text-2xl font-extrabold">4.9/5</div>
              <p className="mt-1 font-body text-sm text-muted-foreground">
                from 12,400 hosts
              </p>
            </div>
          </Tile>

          {/* Mini calendar tile — full width strip showing the booking grid */}
          <Tile className="col-span-2 lg:col-span-4 row-span-1 flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6" delay={0.26}>
            <div className="tile-grid" />
            <div className="relative flex items-center gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-secondary text-primary-soft">
                <CalendarDays className="h-5 w-5" />
              </span>
              <div>
                <p className="font-sans text-sm font-bold">This week</p>
                <p className="font-body text-sm text-muted-foreground">
                  Drag any slot to book — sync is instant.
                </p>
              </div>
            </div>

            {/* the actual mini availability grid */}
            <div className="relative grid grid-cols-7 gap-1.5">
              {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => {
                const booked = [1, 2, 4, 5].includes(i)
                return (
                  <div
                    key={i}
                    className={`grid h-9 w-9 place-items-center rounded-lg font-mono text-xs ${
                      booked
                        ? "bg-primary text-white"
                        : "border border-border-strong bg-white/5 text-muted-foreground"
                    }`}
                  >
                    {booked ? <Check className="h-3.5 w-3.5" /> : d}
                  </div>
                )
              })}
            </div>

            <div className="relative flex items-center gap-2 rounded-xl border border-border-strong bg-white/5 px-3 py-2">
              <CreditCard className="h-4 w-4 text-mint" />
              <span className="font-mono text-xs text-foreground">
                $1,840 collected
              </span>
            </div>
          </Tile>
        </div>
      </div>
    </section>
  )
}
