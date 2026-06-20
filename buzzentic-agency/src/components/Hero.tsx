import { motion } from "motion/react"
import { Star, ArrowRight, Play } from "lucide-react"
import { VideoBg } from "@/components/VideoBg"
import { Button } from "@/components/ui/button"

function CornerSquares() {
  // Four 7x7 solid white squares at the exact corners of the content box (spec).
  const pos = [
    "left-0 top-0",
    "right-0 top-0",
    "left-0 bottom-0",
    "right-0 bottom-0",
  ]
  return (
    <>
      {pos.map((p) => (
        <span
          key={p}
          aria-hidden="true"
          className={`pointer-events-none absolute ${p} size-[7px] bg-paper`}
        />
      ))}
    </>
  )
}

export function Hero() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="top" className="relative min-h-screen w-full overflow-hidden bg-ink">
      <VideoBg />

      {/* flat content layer — NO color overlay/filter per spec; text is pure white */}
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-5 pt-28 pb-[250px] text-center">
        {/* Featured in Fortune badge — liquid-glass per spec */}
        <motion.a
          href="#work"
          onClick={(e) => {
            e.preventDefault()
            go("#work")
          }}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="group mb-8 inline-flex cursor-pointer items-center gap-2 rounded-full bg-white/10 p-1 pr-3 backdrop-blur-sm flat-t hover:bg-white/20"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-bold uppercase tracking-wide text-ink backdrop-blur-md">
            <Star className="size-3.5 fill-ink" />
            Featured in Fortune
          </span>
          <span className="text-xs font-medium text-paper/90">See the story</span>
          <ArrowRight className="size-3.5 text-paper/90 flat-t group-hover:translate-x-0.5" />
        </motion.a>

        {/* Headline with corner accents */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.08 }}
          className="relative px-7 py-6 text-paper"
        >
          <CornerSquares />
          <h1 className="text-balance leading-[1.02]">
            <span className="block font-sans text-[40px] font-light tracking-tight sm:text-6xl md:text-[64px]">
              Agency that makes your
            </span>
            <span className="block font-serif text-[44px] italic sm:text-6xl md:text-[64px]">
              videos &amp; reels viral
            </span>
          </h1>
        </motion.div>

        {/* Sub-headline */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.16 }}
          className="mt-7 max-w-xl text-pretty text-base font-normal leading-relaxed text-paper/75 sm:text-lg"
        >
          Buzzentic turns brands into the algorithm's favourite. We script, edit and
          distribute short-form video engineered to stop the scroll and spread fast.
        </motion.p>

        {/* CTAs — sharp 2px radius, off-white to white on hover (spec) */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.24 }}
          className="mt-9 flex flex-col items-center gap-3 sm:flex-row"
        >
          <Button variant="default" size="lg" onClick={() => go("#contact")}>
            Get a free audit
            <ArrowRight className="size-4" />
          </Button>
          <Button variant="ghostWhite" size="lg" onClick={() => go("#work")}>
            <Play className="size-4 fill-paper" />
            Watch the reel
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
