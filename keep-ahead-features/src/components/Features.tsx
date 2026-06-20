import { ArrowUpRight } from "lucide-react"
import { motion } from "motion/react"
import { features } from "@/data"
import { FadeUp } from "./FadeUp"
import { cn } from "@/lib/utils"

const toneStyles: Record<
  string,
  { glow: string; icon: string; link: string }
> = {
  cyan: {
    glow: "radial-gradient(circle at 18% 12%, rgba(41,240,224,0.28), transparent 55%), linear-gradient(180deg, rgba(8,3,22,0.4) 0%, rgba(20,9,55,0.5) 60%, rgba(41,240,224,0.12) 100%)",
    icon: "text-aurora-cyan shadow-[0_0_28px_-4px_var(--color-aurora-cyan)]",
    link: "text-aurora-cyan",
  },
  violet: {
    glow: "radial-gradient(circle at 18% 12%, rgba(155,92,255,0.30), transparent 55%), linear-gradient(180deg, rgba(8,3,22,0.4) 0%, rgba(20,9,55,0.5) 60%, rgba(155,92,255,0.14) 100%)",
    icon: "text-aurora-violet shadow-[0_0_28px_-4px_var(--color-aurora-violet)]",
    link: "text-aurora-violet",
  },
  magenta: {
    glow: "radial-gradient(circle at 18% 12%, rgba(255,79,208,0.28), transparent 55%), linear-gradient(180deg, rgba(8,3,22,0.4) 0%, rgba(20,9,55,0.5) 60%, rgba(255,79,208,0.14) 100%)",
    icon: "text-aurora-magenta-2 shadow-[0_0_28px_-4px_var(--color-aurora-magenta-2)]",
    link: "text-aurora-magenta-2",
  },
}

export function Features() {
  return (
    <section id="features" className="relative mx-auto max-w-6xl px-5 py-24 sm:py-32">
      <FadeUp className="mb-14 max-w-2xl">
        <p className="mb-3 text-sm font-600 uppercase tracking-[0.2em] text-aurora-cyan">
          The promise
        </p>
        <h2 className="text-3xl font-700 leading-tight sm:text-5xl">
          How We Keep You <span className="aurora-text">Ahead</span>
          <sup className="ml-1 align-super text-base text-fg-dim-2">®</sup>
        </h2>
        <p className="mt-4 text-fg-muted">
          From quick daily updates to deep expert insights, we give you every
          advantage in the AI revolution. Here&#8217;s how we deliver on that
          promise every day.
        </p>
      </FadeUp>

      <div className="grid gap-6 md:grid-cols-3">
        {features.map((f, i) => {
          const t = toneStyles[f.tone]
          return (
            <motion.a
              key={f.title}
              href={f.link === "" ? "#cta" : "#cta"}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="shimmer aurora-ring group relative flex min-h-[330px] cursor-pointer flex-col overflow-hidden rounded-card border border-white/10 p-7 transition-transform duration-500 hover:-translate-y-1.5"
              style={{ background: t.glow }}
            >
              <span
                className={cn(
                  "mb-6 grid size-14 place-items-center rounded-2xl bg-white/5 backdrop-blur",
                  t.icon
                )}
              >
                <f.icon className="size-6" />
              </span>

              <h3 className="font-display text-xl font-600 text-fg">{f.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-fg-muted">
                {f.desc}
              </p>

              <span
                className={cn(
                  "mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-600",
                  t.link
                )}
              >
                {f.link}
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </motion.a>
          )
        })}
      </div>
    </section>
  )
}
