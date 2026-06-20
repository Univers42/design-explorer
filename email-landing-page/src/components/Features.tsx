import { useRef } from "react"
import { motion, useMotionValue, useSpring, useTransform } from "motion/react"
import { features, type Feature } from "@/data"

const accentRing: Record<string, string> = {
  gold: "from-gold/30 to-gold/0 text-gold",
  emerald: "from-emerald/30 to-emerald/0 text-emerald",
  silver: "from-silver/30 to-silver/0 text-silver-2",
  burgundy: "from-burgundy/40 to-burgundy/0 text-[#e87a8f]",
}

function Card({ f, i }: { f: Feature; i: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 150, damping: 16 })
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), { stiffness: 150, damping: 16 })

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }
  const reset = () => {
    mx.set(0)
    my.set(0)
  }

  const Icon = f.icon
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: (i % 3) * 0.08 }}
      className="scene"
    >
      <motion.div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={reset}
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        className="surface-glass shadow-extrude grain group relative h-full overflow-hidden rounded-[1.4rem] p-7"
      >
        <div
          className={`mb-5 inline-flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br ${accentRing[f.accent]} shadow-press`}
          style={{ transform: "translateZ(40px)" }}
        >
          <Icon className="size-7" />
        </div>
        <h3
          className="font-display text-xl font-bold text-silver-2"
          style={{ transform: "translateZ(28px)" }}
        >
          {f.title}
        </h3>
        <p
          className="mt-2.5 text-sm leading-relaxed text-silver/65"
          style={{ transform: "translateZ(18px)" }}
        >
          {f.body}
        </p>
      </motion.div>
    </motion.div>
  )
}

export function Features() {
  return (
    <section id="features" className="relative px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="text-gilded text-sm font-bold uppercase tracking-[0.25em]">
            Capabilities
          </span>
          <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-silver-2 sm:text-5xl">
            Email with a sense of <span className="text-chrome">weight</span>.
          </h2>
          <p className="mt-4 text-silver/65">
            Six engines working in the background so your inbox feels less like a
            list and more like a place.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <Card key={f.title} f={f} i={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
