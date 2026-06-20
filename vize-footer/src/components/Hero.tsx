import { motion, useReducedMotion } from "motion/react"
import { Sparkles, Play, Sliders, Brush, Layers, Type } from "lucide-react"
import { Button } from "@/components/ui/button"
import { STATS } from "@/data"

export function Hero() {
  const reduce = useReducedMotion()

  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="top" className="relative px-4 pt-32 pb-20 sm:px-6 sm:pt-40">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        {/* ---- copy ---- */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="neu-inset-sm inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-semibold text-ink-soft">
            <Sparkles className="size-3.5 text-accent" />
            Soft-touch creative suite
          </span>

          <h1 className="mt-6 text-balance text-[44px] font-extrabold leading-[1.04] tracking-tight text-ink sm:text-[58px] lg:text-[64px]">
            Design tools you can
            <span className="block neu-engrave">actually feel.</span>
          </h1>

          <p className="mt-6 max-w-md text-[17px] leading-relaxed text-ink-soft">
            Vize is one calm clay surface where every layer, brush and control
            rises to meet you and sinks when you press. No noise, no chrome —
            just soft, tactile making.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Button size="lg" onClick={() => go("#pricing")}>
              Start designing
            </Button>
            <Button variant="soft" size="lg" onClick={() => go("#showcase")}>
              <Play className="size-4 text-accent" />
              Watch the reel
            </Button>
          </div>

          {/* stat coins */}
          <div className="mt-12 grid max-w-lg grid-cols-2 gap-4 sm:grid-cols-4">
            {STATS.map((s) => (
              <div
                key={s.label}
                className="neu rounded-2xl px-3 py-4 text-center"
              >
                <div className="text-xl font-extrabold text-ink">{s.value}</div>
                <div className="mt-1 text-[11px] font-medium leading-tight text-ink-faint">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* ---- tactile mock panel: the showpiece ---- */}
        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.94, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="neu-plate rounded-[40px] p-6 sm:p-8">
            {/* window dots */}
            <div className="mb-6 flex items-center justify-between">
              <div className="flex gap-2">
                <span className="neu-inset-sm size-3 rounded-full" />
                <span className="neu-inset-sm size-3 rounded-full" />
                <span className="neu-inset-sm size-3 rounded-full" />
              </div>
              <span className="neu-inset-sm rounded-full px-3 py-1 text-[11px] font-semibold text-ink-faint">
                canvas.vz
              </span>
            </div>

            {/* big canvas well with floating accent shape */}
            <div className="neu-inset relative mb-6 flex h-44 items-center justify-center overflow-hidden rounded-3xl">
              <motion.div
                aria-hidden
                className="neu-accent size-24 rounded-[28px]"
                animate={
                  reduce
                    ? undefined
                    : { rotate: [0, 6, -4, 0], y: [0, -8, 4, 0] }
                }
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              />
              <div className="neu-coin absolute bottom-4 left-4 flex size-10 items-center justify-center rounded-2xl">
                <Brush className="size-4 text-accent" />
              </div>
            </div>

            {/* tool rail */}
            <div className="mb-5 flex items-center gap-3">
              {[Brush, Layers, Type, Sliders].map((Icon, i) => (
                <div
                  key={i}
                  className={`flex size-11 items-center justify-center rounded-2xl ${
                    i === 0 ? "neu-inset-sm" : "neu-sm"
                  }`}
                >
                  <Icon
                    className={`size-4 ${i === 0 ? "text-accent" : "text-ink-soft"}`}
                  />
                </div>
              ))}
              <div className="ml-auto neu-inset-sm flex h-11 flex-1 items-center rounded-2xl px-2">
                {/* slider track + soft knob */}
                <div className="relative h-2 flex-1 rounded-full bg-clay-edge">
                  <span className="neu-coin absolute -top-2 left-[62%] size-6 rounded-full" />
                </div>
              </div>
            </div>

            {/* layer tiles */}
            <div className="space-y-3">
              {[
                { name: "Soft gradient", on: true },
                { name: "Brush mask", on: false },
              ].map((row) => (
                <div
                  key={row.name}
                  className="neu-sm flex items-center justify-between rounded-2xl px-4 py-3"
                >
                  <span className="flex items-center gap-3 text-[13px] font-semibold text-ink">
                    <Layers className="size-4 text-ink-faint" />
                    {row.name}
                  </span>
                  <span
                    className={`flex h-6 w-11 items-center rounded-full p-1 transition-all ${
                      row.on ? "neu-inset bg-accent-soft" : "neu-inset-sm"
                    }`}
                  >
                    <span
                      className={`neu-coin size-4 rounded-full transition-all ${
                        row.on ? "ml-auto" : ""
                      }`}
                    />
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* floating accent badge */}
          <motion.div
            className="neu absolute -right-3 -top-3 hidden rounded-2xl px-4 py-3 sm:block"
            animate={reduce ? undefined : { y: [0, -6, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="text-[11px] font-medium text-ink-faint">rendering</div>
            <div className="text-sm font-extrabold text-accent">60 fps</div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
