import { motion } from "motion/react"
import { Star, ArrowRight, BookOpen } from "lucide-react"
import { Button } from "@/components/ui/button"
import { BookCover } from "@/components/BookCover"
import { STATS } from "@/data"

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="top" className="relative px-4 pt-32 pb-16 sm:pt-40 sm:pb-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        {/* Copy pane */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease }}
          className="glass glass-sheen relative rounded-[2rem] p-7 sm:p-10"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--glass-border)] bg-white/45 px-3.5 py-1.5 text-xs font-semibold text-foreground/75 backdrop-blur-md">
            <span className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-3.5 fill-peach text-peach" />
              ))}
            </span>
            The #1 luminous fantasy of the year
          </div>

          <h1 className="mt-6 font-serif text-5xl leading-[0.98] font-black tracking-tight sm:text-6xl lg:text-7xl">
            The novel that
            <br />
            <span className="text-gradient">frosts the glass.</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            <span className="font-semibold text-foreground">Book Hero</span> by
            Mara Voss — a debut so clear it leaves a mark. Read the first
            chapter, meet the author, and pre-order the frosted-glass
            collector's edition.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button size="lg" onClick={() => go("#editions")}>
              Pre-order the edition
              <ArrowRight className="size-4" />
            </Button>
            <Button size="lg" variant="glass" onClick={() => go("#excerpt")}>
              <BookOpen className="size-4" />
              Read chapter one
            </Button>
          </div>

          {/* Stats strip */}
          <dl className="mt-10 grid grid-cols-4 gap-3 border-t border-white/50 pt-6">
            {STATS.map((s) => (
              <div key={s.label} className="text-center">
                <dt className="font-serif text-2xl font-black text-foreground sm:text-3xl">
                  {s.value}
                </dt>
                <dd className="mt-1 text-[11px] leading-tight font-medium tracking-wide text-muted-foreground uppercase">
                  {s.label}
                </dd>
              </div>
            ))}
          </dl>
        </motion.div>

        {/* Floating book cover showpiece */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, ease, delay: 0.1 }}
          className="relative flex items-center justify-center"
        >
          {/* halo */}
          <div className="absolute h-72 w-72 rounded-full bg-gradient-to-br from-fuchsia/40 to-teal/40 blur-3xl" />
          <div className="bh-float relative">
            <div className="glass-sheen rounded-3xl">
              <BookCover />
            </div>
          </div>
          {/* little floating glass chip */}
          <div className="glass-strong absolute -bottom-2 -left-2 hidden items-center gap-2 rounded-2xl px-4 py-3 sm:flex">
            <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-violet to-fuchsia text-white">
              <Star className="size-4 fill-white" />
            </span>
            <div className="leading-tight">
              <p className="text-sm font-bold">4.9 / 5</p>
              <p className="text-xs text-muted-foreground">28,400 readers</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
