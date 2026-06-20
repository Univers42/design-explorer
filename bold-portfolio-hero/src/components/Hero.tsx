import { motion } from "motion/react"
import { ArrowUpRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Portrait } from "@/components/Portrait"
import { brands } from "@/data"

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden px-4 pt-28 pb-10 sm:px-6 lg:pt-32"
    >
      {/* faint blurred ambient brand wordmark behind everything */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <span className="ghost-word text-[34vw] sm:text-[28vw]">Olivia</span>
      </div>

      <div className="relative mx-auto w-full max-w-6xl">
        {/* eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease }}
          className="mb-4 text-center text-xs font-medium uppercase tracking-[0.4em] text-white/85"
        >
          // Freelance UI / UX Designer
        </motion.p>

        {/* headline + overlapping portrait */}
        <div className="relative flex flex-col items-center">
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.05 }}
            className="chromatic relative z-10 text-center font-display leading-[0.82] tracking-tight text-white"
            style={{ fontSize: "clamp(3.5rem, 12vw, 11.25rem)" }}
          >
            <span className="block sm:inline">New</span>{" "}
            <span className="block sm:inline">Design</span>{" "}
            <span className="block sm:inline">Era</span>
          </motion.h1>

          {/* masked portrait overlapping the text for depth */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.15 }}
            className="pointer-events-none absolute top-1/2 left-1/2 z-20 w-[58vw] max-w-[360px] -translate-x-1/2 -translate-y-[46%] sm:w-[42vw]"
          >
            <div className="iridescent-rim relative rounded-[2.5rem]">
              <Portrait className="aspect-[5/6] w-full drop-shadow-[0_30px_60px_rgba(122,18,0,0.55)]" />
            </div>
          </motion.div>
        </div>

        {/* floating glass info cards */}
        <div className="relative z-30 mt-8 grid gap-4 sm:mt-10 lg:grid-cols-3 lg:items-end">
          {/* left intro */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease, delay: 0.3 }}
            className="glass iridescent-rim rounded-3xl p-5 lg:max-w-xs"
          >
            <p className="text-sm leading-relaxed text-white/90">
              <span className="font-semibold text-white">// I'm Olivia</span> — a
              freelance UI/UX designer turning ambitious ideas into bold,
              brand-defining digital products.
            </p>
            <Button
              variant="default"
              size="sm"
              className="mt-4"
              onClick={() => go("#projects")}
            >
              View Projects <ArrowUpRight className="size-4" />
            </Button>
          </motion.div>

          {/* center spacer / CTA on small screens */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease, delay: 0.38 }}
            className="hidden justify-center lg:flex"
          >
            <Button variant="glass" size="lg" onClick={() => go("#contact")}>
              Let's Work Together
            </Button>
          </motion.div>

          {/* right tagline */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease, delay: 0.46 }}
            className="glass iridescent-rim rounded-3xl p-5 text-right lg:ml-auto lg:max-w-xs"
          >
            <p className="font-display text-2xl uppercase leading-[0.95] tracking-wide text-white">
              // Design that
              <br />
              speaks your brand
            </p>
          </motion.div>
        </div>

        {/* CTA for mobile */}
        <div className="mt-6 flex justify-center lg:hidden">
          <Button variant="glass" size="lg" onClick={() => go("#contact")}>
            Let's Work Together
          </Button>
        </div>

        {/* brand strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, ease, delay: 0.55 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 sm:justify-between"
        >
          {brands.map((b) => (
            <span
              key={b}
              className="font-display text-xl uppercase tracking-widest text-white/90 transition-opacity duration-300 hover:opacity-100"
              style={{ opacity: 0.9 }}
            >
              {b}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
