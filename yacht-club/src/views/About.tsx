import { motion } from "motion/react"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SectionHeader } from "@/components/SectionHeader"
import type { View } from "@/data"

const stats: [string, string][] = [
  ["1998", "Established"],
  ["42", "Yachts in fleet"],
  ["6", "Oceans sailed"],
  ["2,400", "Members worldwide"],
]

export function About({
  navigate,
}: {
  navigate: (v: View, subject?: string) => void
}) {
  return (
    <section className="px-5 pb-24 pt-28 md:px-10 md:pt-36">
      <SectionHeader eyebrow="About" title="A house built on saltwater" />

      <div className="mt-10 grid gap-12 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-xl space-y-5 text-base normal-case leading-relaxed tracking-wide text-foreground/70"
        >
          <p>
            MARIS began with a single wooden sloop and a stubborn belief: that the
            sea is best shared. A quarter-century later, we are a club of sailors,
            captains and dreamers bound by the same horizon.
          </p>
          <p>
            We keep a fleet without compromise, a crew without equal, and a
            calendar of voyages designed to be remembered. Whether you are
            chasing wind across open water or anchoring for a quiet sunset, you
            belong here.
          </p>
          <p className="text-foreground/55">
            Master the elements. Embrace the ocean.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border"
        >
          {stats.map(([value, label]) => (
            <div key={label} className="bg-card/50 p-8 backdrop-blur-md">
              <p className="text-5xl text-gold md:text-6xl">{value}</p>
              <p className="mt-2 font-geist text-xs uppercase tracking-[0.2em] text-muted-foreground">
                {label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="mt-14 flex flex-wrap gap-3">
        <Button
          onClick={() => navigate("membership")}
          className="h-12 cursor-pointer rounded-full px-8 tracking-[0.18em]"
        >
          Become a member
          <ArrowRight />
        </Button>
        <Button
          variant="outline"
          onClick={() => navigate("fleet")}
          className="h-12 cursor-pointer rounded-full border-foreground/30 bg-transparent px-8 tracking-[0.18em] hover:bg-foreground/10 hover:text-foreground"
        >
          View the fleet
        </Button>
      </div>
    </section>
  )
}
