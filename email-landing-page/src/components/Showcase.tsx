import { useRef } from "react"
import { motion, useScroll, useTransform } from "motion/react"
import { Layers, Wand2, Send } from "lucide-react"

const steps = [
  {
    icon: Layers,
    kicker: "01 · Arrive",
    title: "Your inbox, pre-sorted into depth.",
    body: "Aura lifts what's urgent to the front of the stack and pushes noise to the back — a true 3D triage you read at a glance.",
  },
  {
    icon: Wand2,
    kicker: "02 · Understand",
    title: "Summaries with real fidelity.",
    body: "Long threads collapse into a crisp, accurate brief. Tap to fly back into the full conversation, every message a tangible card.",
  },
  {
    icon: Send,
    kicker: "03 · Reply",
    title: "Ship in your own voice.",
    body: "One key drafts a response that sounds like you. Edit, send, schedule — Aura learns from every keystroke.",
  },
]

export function Showcase() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  // 3-layer parallax
  const yBack = useTransform(scrollYProgress, [0, 1], [80, -80])
  const yMid = useTransform(scrollYProgress, [0, 1], [40, -40])
  const yFront = useTransform(scrollYProgress, [0, 1], [10, -10])
  const rotate = useTransform(scrollYProgress, [0, 1], [8, -8])

  return (
    <section id="showcase" ref={ref} className="relative overflow-hidden px-4 py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-2">
        {/* parallax stack */}
        <div className="scene relative h-[440px]">
          <motion.div
            style={{ y: yBack, rotate, transformStyle: "preserve-3d" }}
            className="surface-metal shadow-float absolute left-2 top-6 h-72 w-72 rounded-[1.6rem] sm:left-10"
          />
          <motion.div
            style={{ y: yMid, transformStyle: "preserve-3d" }}
            className="surface-glass shadow-extrude grain absolute left-12 top-20 flex h-64 w-72 flex-col gap-3 rounded-[1.6rem] p-5 sm:left-24"
          >
            {[
              { w: "70%", c: "bg-gold/70" },
              { w: "100%", c: "bg-silver/30" },
              { w: "90%", c: "bg-silver/25" },
              { w: "55%", c: "bg-emerald/60" },
              { w: "80%", c: "bg-silver/20" },
            ].map((b, i) => (
              <div key={i} className="flex items-center gap-2">
                <span className="size-7 rounded-full surface-metal shadow-press" />
                <span className={`h-2.5 rounded-full ${b.c}`} style={{ width: b.w }} />
              </div>
            ))}
          </motion.div>
          <motion.div
            style={{ y: yFront, transformStyle: "preserve-3d" }}
            className="bevel-gold shadow-gold anim-float absolute bottom-6 left-1/2 flex w-56 -translate-x-1/2 items-center gap-3 rounded-2xl px-4 py-3"
          >
            <Wand2 className="size-5 text-[#241a02]" />
            <div>
              <div className="text-sm font-bold text-[#241a02]">Reply drafted</div>
              <div className="text-[11px] text-[#3a2c08]">in 180 milliseconds</div>
            </div>
          </motion.div>
        </div>

        {/* steps */}
        <div>
          <span className="text-gilded text-sm font-bold uppercase tracking-[0.25em]">
            How it feels
          </span>
          <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-silver-2 sm:text-5xl">
            Three moves. <span className="text-chrome">Inbox zero.</span>
          </h2>
          <div className="mt-9 flex flex-col gap-5">
            {steps.map((s, i) => {
              const Icon = s.icon
              return (
                <motion.div
                  key={s.title}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 }}
                  className="surface-glass shadow-extrude flex items-start gap-4 rounded-2xl p-5"
                >
                  <div className="surface-metal shadow-press flex size-11 shrink-0 items-center justify-center rounded-xl text-gold">
                    <Icon className="size-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-widest text-silver/40">
                      {s.kicker}
                    </span>
                    <h3 className="font-display text-lg font-bold text-silver-2">{s.title}</h3>
                    <p className="mt-1 text-sm text-silver/65">{s.body}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
