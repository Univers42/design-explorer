import { motion } from "motion/react"
import { Sparkles, Wand2, ArrowRight, Leaf, MessageCircleHeart } from "lucide-react"
import { VideoBg } from "./VideoBg"
import { Logo } from "./Logo"
import { Button } from "./ui/button"

const PILLS = [
  { label: "Artistic Gallery", tint: "clay-peach" },
  { label: "AI Generation", tint: "clay-sky" },
  { label: "3D Structures", tint: "clay-mint" },
]

export function Hero() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden px-4 pb-16 pt-28 sm:px-6 lg:pt-32"
    >
      <VideoBg />

      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
        {/* ---- left: copy ---- */}
        <div className="text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: "spring", bounce: 0.4, duration: 0.7 }}
            className="clay-pill mx-auto mb-6 inline-flex items-center gap-2 px-4 py-2 lg:mx-0"
          >
            <span className="flex size-6 items-center justify-center rounded-full clay-bubble">
              <Sparkles className="size-3.5 text-white" />
            </span>
            <span className="font-display text-sm font-medium text-[color:var(--color-ink-soft)]">
              Meet your friendly plant-design AI
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, type: "spring", bounce: 0.3, duration: 0.8 }}
            className="font-display text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl"
          >
            Innovating the{" "}
            <span className="italic text-grad">spirit of bloom</span>{" "}
            <span className="inline-flex items-baseline">
              AI
              <span className="ml-2 inline-block animate-[float_6s_ease-in-out_infinite]">
                <Logo className="size-12 translate-y-1 sm:size-14" />
              </span>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18, duration: 0.6 }}
            className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-[color:var(--color-ink-soft)] lg:mx-0"
          >
            Bloom is the squishy little studio that turns a sentence into living
            art. Sketch arrangements, sculpt 3D plant structures, and grow an
            archive of botanical ideas — all with a delightfully friendly
            assistant by your side.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.26, duration: 0.6 }}
            className="mt-8 flex flex-col items-center gap-3 sm:flex-row lg:items-start lg:justify-start"
          >
            <Button variant="grape" size="lg" onClick={() => go("#cta")}>
              <span className="flex size-7 items-center justify-center rounded-full bg-white/25">
                <Wand2 className="size-4" />
              </span>
              Explore Now
            </Button>
            <Button variant="light" size="lg" onClick={() => go("#gallery")}>
              See the gallery
              <ArrowRight className="size-5" />
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
          >
            {PILLS.map((p) => (
              <span
                key={p.label}
                className={`clay-tint ${p.tint} clay-press cursor-default rounded-full px-4 py-2 font-display text-xs font-semibold text-[color:var(--color-ink)]`}
              >
                {p.label}
              </span>
            ))}
          </motion.div>
        </div>

        {/* ---- right: floating clay assistant ---- */}
        <motion.div
          initial={{ opacity: 0, y: 30, rotate: -3 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ delay: 0.2, type: "spring", bounce: 0.35, duration: 0.9 }}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="clay relative space-y-4 p-6">
            <div className="flex items-center gap-3">
              <span className="flex size-12 items-center justify-center clay-grape rounded-2xl">
                <Logo className="size-7" />
              </span>
              <div>
                <p className="font-display text-lg font-semibold">Bloom Assistant</p>
                <p className="flex items-center gap-1.5 text-sm text-[color:var(--color-ink-soft)]">
                  <span className="size-2 rounded-full bg-[color:var(--color-mint)] ring-2 ring-[color:var(--color-mint)]/40" />
                  online &amp; ready to grow
                </p>
              </div>
            </div>

            <div className="clay-well rounded-2xl p-4 text-sm text-[color:var(--color-ink-soft)]">
              "Design a hanging arrangement with trailing pothos and soft pink
              ranunculus for a sunny window."
            </div>

            <div className="clay-tint clay-lilac flex items-start gap-3 rounded-2xl p-4">
              <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full clay-bubble">
                <MessageCircleHeart className="size-4 text-white" />
              </span>
              <p className="text-sm text-[color:var(--color-ink)]">
                Lovely! I sketched 3 layouts and a care plan. Want me to render the
                3D structure next?
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-1">
              {[
                { icon: Leaf, label: "Care plan", tint: "clay-mint" },
                { icon: Wand2, label: "Render 3D", tint: "clay-sky" },
                { icon: Sparkles, label: "Variations", tint: "clay-peach" },
              ].map(({ icon: Icon, label, tint }) => (
                <div
                  key={label}
                  className={`clay-tint ${tint} clay-press flex cursor-default flex-col items-center gap-1.5 rounded-2xl py-3`}
                >
                  <Icon className="size-5 text-[color:var(--color-ink)]" />
                  <span className="font-display text-[0.7rem] font-semibold text-[color:var(--color-ink)]">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* floating decorative chips */}
          <div className="clay-tint clay-lemon absolute -right-4 -top-4 flex size-16 items-center justify-center rounded-[1.6rem] animate-[float_6s_ease-in-out_infinite]">
            <span className="text-2xl">🌸</span>
          </div>
          <div
            className="clay-tint clay-peach absolute -bottom-5 -left-5 flex size-14 items-center justify-center rounded-[1.4rem] animate-[float_7s_ease-in-out_infinite]"
            style={{ animationDelay: "-2s" }}
          >
            <span className="text-xl">🪴</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
