import { useState } from "react"
import { motion } from "motion/react"
import { ArrowRight } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { SectionHeader } from "@/components/SectionHeader"
import { YachtVisual } from "@/components/YachtVisual"
import { yachts, type Yacht, type YachtType, type View } from "@/data"

const filters: ("All" | YachtType)[] = ["All", "Sailing", "Motor", "Catamaran"]

function Spec({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-lg border border-border bg-white/[0.03] px-3 py-3">
      <p className="font-geist text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
        {label}
      </p>
      <p className="mt-1 text-xl">{value}</p>
    </div>
  )
}

export function Fleet({
  navigate,
}: {
  navigate: (v: View, subject?: string) => void
}) {
  const [selected, setSelected] = useState<Yacht | null>(null)

  return (
    <section className="px-5 pb-24 pt-28 md:px-10 md:pt-36">
      <SectionHeader
        eyebrow="The Fleet"
        title="Vessels of distinction"
        intro="Six yachts, each with its own temperament. Sailing thoroughbreds, serene catamarans and tri-deck motor yachts — all crewed, all yours."
      />

      <Tabs defaultValue="All" className="mt-10">
        <TabsList className="bg-white/5">
          {filters.map((f) => (
            <TabsTrigger key={f} value={f} className="cursor-pointer px-4">
              {f}
            </TabsTrigger>
          ))}
        </TabsList>

        {filters.map((f) => (
          <TabsContent key={f} value={f} className="mt-8">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {yachts
                .filter((y) => f === "All" || y.type === f)
                .map((y, i) => (
                  <motion.article
                    key={y.id}
                    initial={{ opacity: 0, y: 26 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.6, delay: (i % 3) * 0.08 }}
                    className="group overflow-hidden rounded-2xl border border-border bg-card/40 backdrop-blur-md transition-colors hover:border-gold/40"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <YachtVisual
                        g={y.gradient}
                        className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
                      />
                      <span className="absolute left-4 top-4 rounded-full border border-white/25 bg-black/30 px-3 py-1 font-geist text-[10px] uppercase tracking-[0.2em] backdrop-blur">
                        {y.type}
                      </span>
                    </div>
                    <div className="p-6">
                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="text-3xl">{y.name}</h3>
                        <span className="font-geist text-xs lowercase text-muted-foreground">
                          {y.length}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-foreground/55">
                        {y.tagline}
                      </p>
                      <div className="mt-5 flex items-center justify-between">
                        <span className="font-geist text-xs normal-case tracking-wide text-gold">
                          {y.from}
                        </span>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setSelected(y)}
                          className="cursor-pointer rounded-full px-3 tracking-[0.15em] hover:bg-foreground/10"
                        >
                          View Details
                          <ArrowRight />
                        </Button>
                      </div>
                    </div>
                  </motion.article>
                ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>

      <Dialog open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <DialogContent className="glass overflow-hidden border-border p-0 sm:max-w-xl">
          {selected && (
            <div>
              <div className="relative aspect-[16/9] overflow-hidden">
                <YachtVisual g={selected.gradient} className="absolute inset-0" />
                <span className="absolute left-5 top-5 rounded-full border border-white/25 bg-black/30 px-3 py-1 font-geist text-[10px] uppercase tracking-[0.2em] backdrop-blur">
                  {selected.type} · {selected.year}
                </span>
              </div>
              <div className="p-6">
                <DialogHeader>
                  <DialogTitle className="text-4xl font-normal">
                    {selected.name}
                  </DialogTitle>
                  <DialogDescription className="text-base normal-case tracking-wide text-foreground/70">
                    {selected.summary}
                  </DialogDescription>
                </DialogHeader>

                <div className="mt-5 grid grid-cols-3 gap-3">
                  <Spec label="Length" value={selected.length} />
                  <Spec label="Guests" value={selected.guests} />
                  <Spec label="Cabins" value={selected.cabins} />
                  <Spec label="Crew" value={selected.crew} />
                  <Spec label="Top speed" value={selected.speed} />
                  <Spec label="Built" value={selected.year} />
                </div>

                <DialogFooter className="mt-6 items-center sm:justify-between">
                  <span className="font-geist text-sm normal-case tracking-wide text-gold">
                    {selected.from}
                  </span>
                  <Button
                    onClick={() => {
                      navigate("contact", `Charter enquiry — ${selected.name}`)
                      setSelected(null)
                    }}
                    className="h-11 cursor-pointer rounded-full px-6 tracking-[0.15em]"
                  >
                    Request Charter
                    <ArrowRight />
                  </Button>
                </DialogFooter>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}
