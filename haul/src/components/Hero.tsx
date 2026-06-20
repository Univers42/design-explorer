import { motion } from "motion/react"
import { ArrowRight, MapPin, Truck, Zap } from "lucide-react"
import { STATS } from "@/data"

export function Hero() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b-[5px] border-ink pt-28 sm:pt-32"
    >
      {/* corner color blocks */}
      <div className="pointer-events-none absolute -right-10 top-24 hidden h-40 w-40 rotate-12 border-[5px] border-ink bg-red shadow-brutal lg:block" />
      <div className="pointer-events-none absolute left-[6%] top-[42%] hidden h-16 w-16 -rotate-6 border-[4px] border-ink bg-blue lg:block" />

      <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-10 px-4 pb-16 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:pb-24">
        {/* LEFT — wordwall */}
        <div>
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-6 inline-flex items-center gap-2 border-[3px] border-ink bg-acid px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-widest shadow-brutal-sm"
          >
            <Zap className="h-4 w-4" fill="currentColor" />
            Logistics. With the lid off.
          </motion.div>

          <h1 className="font-display text-[15vw] leading-[0.84] tracking-tight sm:text-[11vw] lg:text-[7.4rem]">
            <span className="block">WE MOVE IT.</span>
            <span className="block">
              YOU{" "}
              <span className="text-stroke">SEE</span>{" "}
              IT.
            </span>
          </h1>

          <p className="mt-7 max-w-xl border-l-[5px] border-red pl-4 font-sans text-lg leading-snug text-ink-soft">
            HAUL! is the brutally honest freight network. Live GPS, flat rates,
            proof on every drop. No black-box dispatch. No "out for delivery"
            lies. Just cargo, moving.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              onClick={() => go("#book")}
              className="press cursor-pointer inline-flex items-center gap-2 border-[3px] border-ink bg-red px-7 py-4 font-display text-lg uppercase text-white shadow-brutal"
            >
              Book a haul <ArrowRight className="h-5 w-5" />
            </button>
            <button
              onClick={() => go("#tracking")}
              className="press cursor-pointer inline-flex items-center gap-2 border-[3px] border-ink bg-white px-7 py-4 font-display text-lg uppercase shadow-brutal"
            >
              See it move
            </button>
          </div>
        </div>

        {/* RIGHT — live manifest card */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="border-[5px] border-ink bg-white shadow-brutal-lg"
        >
          <div className="flex items-center justify-between border-b-[4px] border-ink bg-ink px-4 py-3">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-acid">
              LIVE MANIFEST // #HL-2294
            </span>
            <span className="flex items-center gap-2 font-mono text-xs font-bold uppercase text-white">
              <span className="h-2.5 w-2.5 animate-pulse bg-acid" />
              IN TRANSIT
            </span>
          </div>

          {/* faux map */}
          <div className="relative h-44 overflow-hidden border-b-[4px] border-ink diag-stripes">
            <div className="absolute inset-0 bg-paper/85" />
            <svg
              className="absolute inset-0 h-full w-full"
              viewBox="0 0 400 180"
              preserveAspectRatio="none"
            >
              <path
                d="M20 150 C 120 150, 120 40, 220 40 S 360 30, 380 30"
                fill="none"
                stroke="#0a0a0a"
                strokeWidth="5"
                strokeDasharray="2 12"
                strokeLinecap="round"
              />
            </svg>
            <span className="absolute left-3 bottom-3 grid h-9 w-9 place-items-center border-[3px] border-ink bg-blue text-white">
              <MapPin className="h-4 w-4" />
            </span>
            <span className="absolute right-3 top-3 grid h-9 w-9 place-items-center border-[3px] border-ink bg-acid">
              <MapPin className="h-4 w-4" />
            </span>
            <motion.span
              className="absolute grid h-10 w-10 place-items-center border-[3px] border-ink bg-red text-white"
              initial={{ left: "12%", top: "78%" }}
              animate={{ left: ["12%", "55%", "88%"], top: ["78%", "32%", "16%"] }}
              transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
            >
              <Truck className="h-5 w-5" />
            </motion.span>
          </div>

          <div className="grid grid-cols-2 divide-x-[3px] divide-ink border-b-[4px] border-ink">
            <div className="px-4 py-3">
              <p className="font-mono text-[10px] uppercase tracking-widest text-ink-soft">
                From
              </p>
              <p className="font-display text-base">PORTLAND, OR</p>
            </div>
            <div className="px-4 py-3">
              <p className="font-mono text-[10px] uppercase tracking-widest text-ink-soft">
                ETA
              </p>
              <p className="font-display text-base text-red">14 MIN</p>
            </div>
          </div>
          <div className="flex items-center justify-between px-4 py-3">
            <span className="font-mono text-xs font-bold uppercase">
              Carrier: M. RIVERA
            </span>
            <span className="border-[3px] border-ink bg-acid px-2 py-0.5 font-mono text-xs font-bold uppercase">
              BONDED
            </span>
          </div>
        </motion.div>
      </div>

      {/* STAT BAR */}
      <div className="grid grid-cols-2 divide-x-[3px] divide-y-[3px] divide-ink border-t-[5px] border-ink sm:grid-cols-4 sm:divide-y-0">
        {STATS.map((s) => (
          <div key={s.label} className="bg-paper px-5 py-6">
            <p className="font-display text-4xl leading-none sm:text-5xl">
              {s.value}
            </p>
            <p className="mt-2 font-mono text-xs font-bold uppercase tracking-widest text-ink-soft">
              {s.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
