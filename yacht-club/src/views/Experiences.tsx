import { motion } from "motion/react"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SectionHeader } from "@/components/SectionHeader"
import { YachtVisual } from "@/components/YachtVisual"
import { experiences, type View } from "@/data"

export function Experiences({
  navigate,
}: {
  navigate: (v: View, subject?: string) => void
}) {
  return (
    <section className="px-5 pb-24 pt-28 md:px-10 md:pt-36">
      <SectionHeader
        eyebrow="Experiences"
        title="Curated by the sea"
        intro="From a single golden evening to a week among hidden islands — moments composed for those who measure life in horizons."
      />

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {experiences.map((e, i) => (
          <motion.article
            key={e.name}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: (i % 2) * 0.1 }}
            className="group relative flex min-h-[340px] flex-col justify-end overflow-hidden rounded-2xl border border-border"
          >
            <YachtVisual
              g={e.gradient}
              className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
            <div className="relative p-7">
              <div className="flex flex-wrap items-center gap-2 font-geist text-[10px] uppercase tracking-[0.2em] text-white/70">
                <span>{e.location}</span>
                <span className="text-white/30">/</span>
                <span>{e.duration}</span>
              </div>
              <h3 className="mt-3 text-4xl">{e.name}</h3>
              <p className="mt-2 max-w-md text-sm normal-case leading-relaxed tracking-wide text-white/70">
                {e.blurb}
              </p>
              <div className="mt-6 flex items-center justify-between">
                <span className="font-geist text-sm normal-case tracking-wide text-gold">
                  {e.price}
                </span>
                <Button
                  variant="outline"
                  onClick={() => navigate("contact", `Experience — ${e.name}`)}
                  className="h-10 cursor-pointer rounded-full border-foreground/30 bg-white/5 px-5 tracking-[0.15em] hover:bg-foreground/15 hover:text-foreground"
                >
                  Reserve
                  <ArrowRight />
                </Button>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
