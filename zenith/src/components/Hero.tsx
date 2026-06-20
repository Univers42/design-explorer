import { motion } from "motion/react"
import { ArrowDown } from "lucide-react"
import { HeroVideoBg } from "./HeroVideoBg"

const word = {
  hidden: { opacity: 0, y: "0.4em" },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: 0.15 + i * 0.09, ease: [0.22, 1, 0.36, 1] as const },
  }),
}

export function Hero() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="top" className="relative min-h-[100svh] w-full text-white">
      <HeroVideoBg />

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col px-5 md:px-8">
        {/* top meta row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex items-center justify-between pt-24 md:pt-28"
        >
          <span className="label text-white/70">[ Vol. 37 — Premium SaaS ]</span>
          <span className="label hidden text-white/70 sm:block">Est. MMXXVI</span>
        </motion.div>

        {/* giant typographic hero — words break graphically */}
        <div className="flex flex-1 flex-col justify-center py-16">
          <h1 className="font-display font-black leading-[0.86] tracking-[-0.04em]">
            {["Software,", "distilled", "to essence."].map((w, i) => (
              <motion.span
                key={w}
                custom={i}
                variants={word}
                initial="hidden"
                animate="show"
                className="block text-[15vw] sm:text-[12vw] md:text-[9.5vw] lg:text-[8.5rem]"
              >
                {i === 1 ? <em className="italic font-normal">{w}</em> : w}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="mt-8 max-w-xl font-body text-lg leading-relaxed text-white/85 sm:text-xl"
          >
            ZENITH is the operating layer for ambitious teams — black, white, and
            nothing in the way. Plan, build, and ship with austere clarity.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.74 }}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >
            <button
              onClick={() => go("#pricing")}
              className="label border-2 border-white bg-white px-8 py-4 text-black cursor-pointer transition-none hover:bg-transparent hover:text-white"
            >
              Start free
            </button>
            <button
              onClick={() => go("#product")}
              className="label border-2 border-white bg-transparent px-8 py-4 text-white cursor-pointer transition-none hover:bg-white hover:text-black"
            >
              See the product
            </button>
          </motion.div>
        </div>

        {/* bottom scroll cue */}
        <motion.button
          onClick={() => go("#product")}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="flex items-center gap-3 pb-8 cursor-pointer text-left"
        >
          <span className="flex size-10 items-center justify-center border-2 border-white">
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            >
              <ArrowDown className="size-4" />
            </motion.span>
          </span>
          <span className="label text-white/70">Scroll to begin</span>
        </motion.button>
      </div>
    </section>
  )
}
