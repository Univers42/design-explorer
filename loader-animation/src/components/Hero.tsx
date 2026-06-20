import { motion } from "motion/react"
import { ArrowDown, Gauge, Sparkles } from "lucide-react"
import { Reveal } from "./Reveal"
import { LoaderGauge } from "./LoaderGauge"

export function Hero() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="top" className="relative px-3 pb-20 pt-28 md:px-6 md:pt-36">
      <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        {/* Left: copy on a leather + parchment plaque */}
        <div className="relative">
          <Reveal>
            <span className="brushed inset-well mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-leather-dark">
              <Sparkles className="size-3.5 text-brass-dark" />
              The loader animation kit
            </span>
          </Reveal>

          <Reveal delay={0.05}>
            <h1 className="emboss-brass font-serif text-5xl italic leading-[1.02] text-brass-light md:text-7xl lg:text-[5.2rem]">
              Loaders that
              <br />
              <span className="text-parchment">feel real.</span>
            </h1>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="mt-6 max-w-md text-base leading-relaxed text-parchment/80 md:text-lg">
              LoomKit is a drop-in React loading-screen kit. Brass odometers,
              leather counters, glass progress rails — every loader is built
              from real materials, with weighty, tactile motion. One import and
              your app boots with character.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <button
                onClick={() => go("#showcase")}
                className="brass bevel-brass tactile flex cursor-pointer items-center gap-2 rounded-xl px-7 py-3.5 text-base font-bold text-walnut engrave-light"
              >
                <Gauge className="size-5" />
                Browse the loaders
              </button>
              <button
                onClick={() => go("#contact")}
                className="leather grain raise tactile flex cursor-pointer items-center gap-2 rounded-xl px-7 py-3.5 text-base font-semibold text-brass-light"
              >
                Get early access
              </button>
            </div>
          </Reveal>

          <Reveal delay={0.28}>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3">
              {[
                ["28", "Crafted loaders"],
                ["4kb", "Gzipped runtime"],
                ["0", "Config to start"],
              ].map(([n, l]) => (
                <div key={l} className="flex flex-col">
                  <span className="emboss-brass font-mono text-2xl font-bold text-brass-light">
                    {n}
                  </span>
                  <span className="text-xs uppercase tracking-wider text-parchment/55">
                    {l}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Right: the brass gauge showpiece in a recessed walnut case */}
        <Reveal delay={0.15} y={36}>
          <motion.div
            initial={{ rotate: -2 }}
            animate={{ rotate: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="leather grain raise stitch relative mx-auto w-full max-w-md rounded-[1.75rem] p-6 md:p-8"
          >
            <LoaderGauge />
            <div className="mt-6 brushed inset-well rounded-2xl px-5 py-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-wider text-steel-dark">
                  loader.boot()
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-felt-light shadow-[0_0_6px_#3c7560]" />
                  <span className="font-mono text-xs font-semibold text-leather-dark">
                    live
                  </span>
                </span>
              </div>
            </div>
          </motion.div>
        </Reveal>
      </div>

      <Reveal delay={0.4}>
        <button
          onClick={() => go("#showcase")}
          className="mx-auto mt-16 flex cursor-pointer flex-col items-center gap-1 text-parchment/50 transition-colors hover:text-brass-light"
          aria-label="Scroll to loaders"
        >
          <span className="text-[10px] uppercase tracking-[0.3em]">Wind down</span>
          <ArrowDown className="size-4 animate-bounce" />
        </button>
      </Reveal>
    </section>
  )
}
