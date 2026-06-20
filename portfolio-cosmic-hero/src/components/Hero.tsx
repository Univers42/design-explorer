import { ArrowDownRight, Star, Asterisk } from "lucide-react"
import { motion } from "motion/react"
import { HlsVideoBg } from "@/components/HlsVideoBg"
import { Button } from "@/components/ui/button"
import { HLS_SRC, STATS } from "@/data"

export function Hero() {
  const go = (href: string) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <section id="top" className="relative overflow-hidden bg-paper pt-20">
      {/* Hazard top strip */}
      <div className="stripes h-4 w-full" />

      <div className="mx-auto max-w-7xl px-4 pb-10 md:px-6">
        {/* Eyebrow row */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-x-[3px] border-t-[3px] border-ink bg-ink px-4 py-2 text-paper">
          <span className="label-mono flex items-center gap-2">
            <Star className="size-3" fill="currentColor" /> Portfolio of Jett Aurelius
          </span>
          <span className="label-mono hidden sm:inline">EST. 2014 — LOW EARTH ORBIT</span>
          <span className="label-mono text-yellow">[ AVAILABLE Q3 ]</span>
        </div>

        {/* Massive display headline */}
        <div className="border-brutal bg-paper">
          <div className="px-4 pt-6 md:px-8 md:pt-10">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.2, 0.9, 0.3, 1] }}
              className="font-sans text-[16vw] leading-[0.84] font-bold tracking-tighter uppercase md:text-[12rem]"
            >
              <span className="block">Cosmic</span>
              <span className="flex items-end gap-3">
                <span className="text-outline">Brutal</span>
                <Asterisk
                  className="mb-2 hidden size-[8vw] text-red md:block md:size-24"
                  strokeWidth={2.5}
                />
              </span>
              <span className="block text-red">Design.</span>
            </motion.h1>
          </div>

          {/* Hero video panel */}
          <div className="grid gap-0 md:grid-cols-5">
            <div className="relative col-span-3 m-3 aspect-video overflow-hidden border-brutal md:m-4 md:aspect-auto md:min-h-[340px]">
              <HlsVideoBg src={HLS_SRC} />
              {/* hard label over video */}
              <div className="absolute left-3 top-3 z-10 border-brutal-2 bg-yellow px-2 py-1">
                <span className="label-mono text-ink">REEL // 2025</span>
              </div>
              <div className="absolute bottom-3 right-3 z-10 flex items-center gap-2 border-brutal-2 bg-ink px-2 py-1">
                <span className="size-2 animate-blink rounded-full bg-red" />
                <span className="label-mono text-paper">LIVE FEED</span>
              </div>
            </div>

            <div className="col-span-2 flex flex-col justify-between gap-6 p-4 md:p-6">
              <p className="font-sans text-lg leading-snug font-medium md:text-xl">
                I'm a designer-engineer building{" "}
                <span className="bg-blue px-1 text-paper">interstellar</span>{" "}
                interfaces, kinetic identities and oversized type. No gradients.
                No fluff. No mercy.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row md:flex-col lg:flex-row">
                <Button
                  variant="red"
                  size="lg"
                  className="w-full"
                  onClick={() => go("#work")}
                >
                  See the work <ArrowDownRight className="size-5" />
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full"
                  onClick={() => go("#contact")}
                >
                  Say hi
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="grid grid-cols-2 border-x-[3px] border-b-[3px] border-ink md:grid-cols-4">
          {STATS.map((s, i) => (
            <div
              key={s.label}
              className={`flex flex-col gap-1 px-4 py-5 ${
                i !== 0 ? "border-t-[3px] border-ink md:border-t-0 md:border-l-[3px]" : ""
              } ${i === 1 ? "border-l-[3px] border-ink md:border-l-[3px]" : ""} ${
                i % 2 === 1 ? "bg-paper" : "bg-paper"
              }`}
            >
              <span className="font-sans text-4xl font-bold tracking-tight md:text-5xl">
                {s.value}
              </span>
              <span className="label-mono text-ink/70">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
