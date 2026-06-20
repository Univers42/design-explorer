import { motion } from "motion/react"
import { ArrowUpRight } from "lucide-react"
import { PRODUCTS } from "@/data"
import { Button } from "@/components/ui/button"

function MiniShoe({ accent }: { accent: string }) {
  return (
    <svg viewBox="0 0 220 130" className="w-full" aria-hidden="true">
      <g stroke="var(--ink)" strokeWidth="4" strokeLinejoin="round">
        <path d="M16 104 L204 104 L204 116 L24 116 Q16 116 16 108 Z" fill="var(--ink)" />
        <rect x="16" y="98" width="188" height="9" fill="var(--paper)" />
        <path
          d="M22 100 L22 62 Q22 46 48 42 L104 34 Q122 31 134 44 L168 70 Q204 76 204 92 L204 100 Z"
          fill="var(--paper)"
        />
        <path d="M22 100 L22 72 L66 72 L66 100 Z" className={accent} />
        <path d="M66 88 Q116 60 170 80" fill="none" strokeWidth="7" />
      </g>
    </svg>
  )
}

export default function Products() {
  return (
    <section id="gear" className="border-b-[3px] border-ink bg-orange py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="inline-block border-[3px] border-ink bg-paper px-3 py-1 font-display text-xs uppercase tracking-widest text-ink shadow-block-sm">
              The Gear
            </span>
            <h2 className="mt-5 font-display text-[clamp(2.25rem,6vw,4.5rem)] uppercase leading-[0.9] tracking-tight text-ink">
              Pick your <br />
              <span className="text-paper" style={{ WebkitTextStroke: "3px var(--ink)" }}>
                weapon
              </span>
            </h2>
          </div>
          <p className="max-w-sm font-sans text-lg font-semibold text-ink">
            Three silhouettes. One mission — make you unstoppable on any court.
          </p>
        </div>

        <div className="mt-12 grid gap-7 lg:grid-cols-3">
          {PRODUCTS.map((p, i) => (
            <motion.article
              key={p.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="flex flex-col border-[4px] border-ink bg-card shadow-block-lg"
            >
              <div className={`relative border-b-[4px] border-ink ${p.bg} p-6`}>
                <span className="absolute left-4 top-4 border-[3px] border-ink bg-ink px-2 py-0.5 font-display text-[0.65rem] uppercase tracking-widest text-paper">
                  {p.tag}
                </span>
                <div className="mt-6">
                  <MiniShoe accent={p.accent} />
                </div>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-baseline justify-between">
                  <h3 className="font-display text-3xl uppercase tracking-tight text-ink">
                    {p.name}
                  </h3>
                  <span className="border-[3px] border-ink bg-yellow px-2 py-0.5 font-display text-lg text-ink">
                    {p.price}
                  </span>
                </div>
                <p className="mt-3 flex-1 font-sans font-medium leading-relaxed text-ink/75">
                  {p.desc}
                </p>
                <Button
                  variant="dark"
                  className="mt-6 w-full"
                  onClick={() =>
                    document.querySelector("#drops")?.scrollIntoView({ behavior: "smooth" })
                  }
                >
                  Cop Now <ArrowUpRight className="size-5" />
                </Button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
