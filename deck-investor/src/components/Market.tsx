import { motion } from "motion/react"
import { Eyebrow } from "./Shapes"

const TAM = [
  { label: "TAM", value: "$340B", sub: "Global industrial automation", scale: 1, color: "bg-yellow text-ink" },
  { label: "SAM", value: "$58B", sub: "Connected-plant software", scale: 0.62, color: "bg-blue text-cream" },
  { label: "SOM", value: "$2.1B", sub: "Serviceable by 2030", scale: 0.32, color: "bg-red text-cream" },
]

export function Market() {
  return (
    <section
      id="market"
      className="border-b-2 border-ink bg-yellow py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-12 flex flex-col gap-5">
          <Eyebrow color="red">Market</Eyebrow>
          <h2 className="max-w-4xl font-display text-[clamp(2.2rem,6vw,4.5rem)] font-black uppercase leading-[0.9]">
            A <span className="bg-ink px-2 text-cream">$340B</span> floor,
            barely wired
          </h2>
          <p className="max-w-2xl font-body text-lg font-medium text-ink/80">
            Reshoring, labor shortages, and the cost of downtime are pushing
            plant intelligence from pilots to fleet-wide rollouts.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          {/* Concentric TAM/SAM/SOM as nested squares */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="relative mx-auto aspect-square w-full max-w-md border-2 border-ink bg-cream shadow-hard-lg"
          >
            {TAM.map((t, i) => {
              const inset = i * 18
              return (
                <div
                  key={t.label}
                  className={`absolute flex flex-col items-center justify-start border-2 border-ink ${t.color}`}
                  style={{
                    inset: `${inset}%`,
                    paddingTop: `${4 + i * 1}%`,
                  }}
                >
                  <span className="font-mono text-[11px] font-bold uppercase tracking-widest">
                    {t.label}
                  </span>
                  <span className="font-display text-2xl font-black leading-none sm:text-3xl">
                    {t.value}
                  </span>
                </div>
              )
            })}
          </motion.div>

          {/* Legend + bars */}
          <div className="flex flex-col justify-center gap-5">
            {TAM.map((t, i) => (
              <motion.div
                key={t.label}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="border-2 border-ink bg-cream shadow-hard"
              >
                <div className={`flex items-center justify-between px-5 py-3 ${t.color} border-b-2 border-ink`}>
                  <span className="font-display text-xl font-black uppercase">
                    {t.label}
                  </span>
                  <span className="font-display text-2xl font-black">
                    {t.value}
                  </span>
                </div>
                <div className="px-5 py-4">
                  <p className="font-body text-sm font-medium text-ink/75">
                    {t.sub}
                  </p>
                  <div className="mt-3 h-3 w-full border-2 border-ink bg-bg">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${t.scale * 100}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: i * 0.1 }}
                      className={`h-full ${t.color.split(" ")[0]}`}
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
