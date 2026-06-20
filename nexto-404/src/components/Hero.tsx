import { motion } from "motion/react"
import { ArrowRight, Home, Search } from "lucide-react"
import { useState } from "react"

/**
 * THE SHOWPIECE — a neumorphic 404.
 * A single carved "well" holds the giant 4 0 4, where the 0 is an inset dial.
 * Floating soft chips (cloud, heart) drift above the sculpted title.
 */
export function Hero() {
  const [q, setQ] = useState("")

  return (
    <section id="top" className="relative overflow-hidden px-5 pt-10 pb-20 sm:px-10 sm:pt-16">
      {/* drifting ambient orbs */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-violet/10 blur-3xl anim-orb" />
      <div className="pointer-events-none absolute top-40 -right-20 h-80 w-80 rounded-full bg-[#f7b2fb]/20 blur-3xl anim-orb" />

      <div className="relative mx-auto max-w-[1000px] text-center">
        {/* lost text */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-5 text-[15px] text-ink-mute"
        >
          Seems you've wandered off…
        </motion.p>

        {/* THE 404 DIAL — extruded numerals around an inset dial */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 flex items-center justify-center gap-3 sm:gap-6"
        >
          <Numeral>4</Numeral>

          {/* the inset "0" — a carved dial */}
          <div className="neu-inset relative grid h-28 w-28 place-items-center rounded-full sm:h-40 sm:w-40">
            <span className="absolute inset-0 m-auto h-20 w-20 rounded-full neu-raised anim-pulse-ring sm:h-28 sm:w-28" />
            <div className="neu-raised grid h-20 w-20 place-items-center rounded-full sm:h-28 sm:w-28">
              <span className="text-4xl font-bold neu-gradient-fill sm:text-6xl">0</span>
            </div>
          </div>

          <Numeral>4</Numeral>
        </motion.div>

        {/* title wrapper with floating decorations */}
        <div className="relative mx-auto mb-4 inline-block">
          <span
            aria-hidden="true"
            className="absolute -top-7 -left-7 text-4xl neu-gradient-fill anim-float-a"
          >
            ☁
          </span>
          <span
            aria-hidden="true"
            className="absolute -bottom-6 right-8 text-3xl neu-gradient-fill anim-float-b"
          >
            ♥
          </span>
          <h1 className="text-[clamp(34px,5.5vw,56px)] font-medium leading-[1.06] tracking-[-1.5px] text-ink">
            Whoops! Nothing here yet
          </h1>
        </div>

        <p className="mx-auto mb-9 max-w-xl text-[15px] leading-relaxed text-ink-soft">
          The page you're after has drifted out of orbit. Grab a 30-minute{" "}
          <span className="font-semibold text-violet-deep">chat</span> to explore your options — or
          search your way back below.
        </p>

        {/* carved search well + buttons */}
        <form
          onSubmit={(e) => {
            e.preventDefault()
            const t = document.getElementById(q.trim() ? "features" : "top")
            t?.scrollIntoView({ behavior: "smooth" })
          }}
          className="mx-auto mb-7 flex max-w-md items-center gap-3"
        >
          <div className="neu-inset flex flex-1 items-center gap-2 rounded-pill px-5 py-3">
            <Search className="h-4 w-4 shrink-0 text-ink-mute" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search nexto…"
              aria-label="Search"
              className="w-full bg-transparent text-sm text-ink placeholder:text-ink-mute focus:outline-none"
            />
          </div>
          <button
            type="submit"
            aria-label="Search"
            className="neu-accent grid h-12 w-12 shrink-0 place-items-center rounded-full"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href="#top"
            className="neu-raised neu-press inline-flex cursor-pointer items-center gap-2 rounded-pill px-6 py-3 text-sm font-semibold text-ink"
          >
            <Home className="h-4 w-4" /> Take me home
          </a>
          <a
            href="#contact"
            className="neu-accent group inline-flex cursor-pointer items-center gap-2 rounded-pill px-6 py-3 text-sm font-semibold"
          >
            Book a chat
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </section>
  )
}

function Numeral({ children }: { children: string }) {
  return (
    <div className="neu-raised-lg grid h-28 w-24 place-items-center rounded-[2rem] sm:h-40 sm:w-32">
      <span className="text-6xl font-bold text-ink sm:text-8xl">{children}</span>
    </div>
  )
}
