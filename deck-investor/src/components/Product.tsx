import { motion } from "motion/react"
import { FEATURES } from "@/data"
import { Circle, Eyebrow, Square, Triangle } from "./Shapes"
import { cn } from "@/lib/utils"

const HEAD: Record<string, string> = {
  red: "bg-red text-cream",
  blue: "bg-blue text-cream",
  yellow: "bg-yellow text-ink",
  ink: "bg-ink text-cream",
}

function Glyph({ color }: { color: string }) {
  if (color === "blue")
    return <Circle color="cream" className="h-7 w-7" />
  if (color === "red")
    return <Square color="cream" className="h-6 w-6 rotate-12" />
  if (color === "yellow")
    return <Triangle color="#121212" className="h-7 w-7" />
  return (
    <span className="block h-7 w-7 half-top border-2 border-cream bg-cream/0" />
  )
}

export function Product() {
  return (
    <section
      id="product"
      className="border-b-2 border-ink bg-blue py-20 text-cream sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-12 flex flex-col gap-5">
          <Eyebrow color="yellow" className="text-ink">
            The Product
          </Eyebrow>
          <h2 className="max-w-4xl font-display text-[clamp(2.2rem,6vw,4.5rem)] font-black uppercase leading-[0.9] text-cream">
            One system.{" "}
            <span className="bg-yellow px-2 text-ink">Every machine.</span>
          </h2>
          <p className="max-w-2xl font-body text-lg font-medium text-cream/80">
            FORMA is a single control plane that sits on top of your existing
            hardware — no rip-and-replace, no integrator, no firmware burn.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {FEATURES.map((f, i) => (
            <motion.article
              key={f.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="flex flex-col border-2 border-ink bg-cream text-ink shadow-hard-lg"
            >
              <div
                className={cn(
                  "flex items-center justify-between border-b-2 border-ink px-5 py-4",
                  HEAD[f.color]
                )}
              >
                <span className="font-mono text-xs font-bold uppercase tracking-widest">
                  {f.tag}
                </span>
                <Glyph color={f.color} />
              </div>
              <div className="p-6">
                <h3 className="font-display text-3xl font-black uppercase leading-none">
                  {f.title}
                </h3>
                <p className="mt-3 font-body text-[15px] leading-relaxed text-ink/75">
                  {f.body}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
