import { ArrowRight, Feather, Sparkles, Star } from "lucide-react"
import { motion } from "motion/react"
import { Button } from "@/components/ui/button"
import { Parallax } from "@/components/Parallax"
import { stats } from "@/data"

function go(href: string) {
  document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
}

export function Hero() {
  return (
    <section
      id="top"
      className="paper-grain relative isolate overflow-hidden pb-20 pt-28 sm:pt-32"
    >
      {/* --- layered ambient story backdrop (parallax depth) --- */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        {/* far layer: twilight wash + stars */}
        <Parallax distance={40} className="absolute inset-0">
          <div className="absolute -right-24 -top-24 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(closest-side,rgba(124,92,255,0.16),transparent)]" />
          <div className="absolute -left-32 top-40 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(closest-side,rgba(253,177,129,0.28),transparent)]" />
          {[...Array(14)].map((_, i) => (
            <span
              key={i}
              className="twinkle absolute rounded-full bg-gold"
              style={{
                top: `${(i * 53) % 90 + 4}%`,
                left: `${(i * 37) % 92 + 3}%`,
                width: i % 3 === 0 ? 5 : 3,
                height: i % 3 === 0 ? 5 : 3,
                animationDelay: `${(i % 5) * 0.6}s`,
              }}
            />
          ))}
        </Parallax>
        {/* drifting ink leaves */}
        <Parallax distance={90} className="absolute inset-0">
          <Feather className="drift-slow absolute left-[8%] top-[22%] size-10 text-ember-deep/40 -rotate-12" />
          <Feather className="drift-slower absolute right-[12%] top-[58%] size-14 text-primary/20 rotate-12" />
          <Sparkles className="drift-slow absolute right-[26%] top-[16%] size-8 text-gold/60" />
        </Parallax>
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr]">
        {/* --- narrative copy --- */}
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-paper-edge bg-paper/80 px-3.5 py-1.5 shadow-sm"
          >
            <span className="chapter-label text-primary">Once upon a skill</span>
            <span className="size-1 rounded-full bg-ember-deep" />
            <span className="flex items-center gap-1 text-xs font-medium text-ink-soft">
              <Star className="size-3.5 fill-gold text-gold" /> 4.9 from 2.1M readers
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="narrative-xl mt-6 text-[clamp(2.7rem,7vw,5.2rem)]"
          >
            Every learner has a{" "}
            <span className="relative inline-block">
              <span className="ink-underline italic text-primary">story.</span>
            </span>
            <br />
            <span className="text-ink-soft">Let&apos;s write</span> yours.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-ink-soft"
          >
            Learnly turns learning into a journey told in chapters — a single
            guided path, mentors who remember your plot, and lessons you actually
            finish. No endless catalog. Just the next page.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <Button
              size="lg"
              onClick={() => go("#start")}
              className="group h-12 cursor-pointer rounded-full bg-primary px-7 text-base text-primary-foreground shadow-[0_16px_40px_-16px_rgba(194,85,43,0.95)] hover:bg-ember-deep"
            >
              Open chapter one
              <ArrowRight className="size-4.5 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => go("#story")}
              className="h-12 cursor-pointer rounded-full border-paper-edge bg-paper/70 px-7 text-base text-foreground hover:bg-secondary"
            >
              Read the story
            </Button>
          </motion.div>

          {/* mini stat ribbon */}
          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-11 grid max-w-lg grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4"
          >
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="font-display text-2xl font-700 text-foreground">
                  {s.value}
                </dt>
                <dd className="mt-0.5 text-xs leading-snug text-ink-soft">
                  {s.label}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* --- the open storybook (focal showpiece) --- */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, rotate: -1 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 mx-auto w-full max-w-md"
        >
          {/* glow under the book */}
          <div className="ember-glow absolute -inset-6 -z-10 rounded-[3rem]" />

          {/* the book */}
          <div className="relative grid grid-cols-2 overflow-hidden rounded-[2rem] border border-paper-edge bg-card shadow-[0_40px_90px_-40px_rgba(42,33,24,0.55)]">
            {/* spine highlight */}
            <div className="pointer-events-none absolute inset-y-6 left-1/2 z-20 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-paper-edge to-transparent" />

            {/* left page — cover-ish */}
            <div className="relative flex flex-col justify-between bg-gradient-to-br from-twilight to-twilight-2 p-6 text-paper">
              <div>
                <p className="chapter-label text-ember">Chapter 01</p>
                <h3 className="font-display mt-3 text-3xl font-700 leading-tight">
                  The Spark
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-paper/70">
                  Where a question becomes a quest.
                </p>
              </div>
              <div className="mt-8 flex items-center gap-2">
                {[...Array(4)].map((_, i) => (
                  <span
                    key={i}
                    className={`h-1.5 rounded-full ${
                      i === 0 ? "w-6 bg-ember" : "w-3 bg-paper/25"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* right page — progress / lesson */}
            <div className="flex flex-col gap-4 bg-paper p-6">
              <div className="flex items-center justify-between">
                <span className="chapter-label text-ink-soft">Your path</span>
                <span className="rounded-full bg-secondary px-2.5 py-1 text-[0.65rem] font-semibold text-secondary-foreground">
                  68% read
                </span>
              </div>

              {[
                { t: "What pulls you?", done: true },
                { t: "Map the route", done: true },
                { t: "First real scene", done: false },
                { t: "Meet your mentor", done: false },
              ].map((row) => (
                <div key={row.t} className="flex items-center gap-3">
                  <span
                    className={`grid size-6 shrink-0 place-items-center rounded-full text-[0.6rem] font-bold ${
                      row.done
                        ? "bg-primary text-primary-foreground"
                        : "border border-paper-edge bg-card text-ink-soft"
                    }`}
                  >
                    {row.done ? "✓" : "•"}
                  </span>
                  <span
                    className={`text-sm ${
                      row.done ? "text-foreground" : "text-ink-soft"
                    }`}
                  >
                    {row.t}
                  </span>
                </div>
              ))}

              <div className="mt-1 h-2 overflow-hidden rounded-full bg-secondary">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "68%" }}
                  transition={{ duration: 1.2, delay: 0.7, ease: "easeOut" }}
                  className="h-full rounded-full bg-gradient-to-r from-ember-deep to-gold"
                />
              </div>
            </div>
          </div>

          {/* floating "next page" tab */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="drift-slow absolute -bottom-5 -right-3 flex items-center gap-2 rounded-2xl border border-paper-edge bg-card px-4 py-3 shadow-[0_18px_40px_-18px_rgba(42,33,24,0.5)]"
          >
            <span className="grid size-9 place-items-center rounded-full bg-ember/30 text-ember-deep">
              <Sparkles className="size-4.5" />
            </span>
            <div className="leading-tight">
              <p className="text-xs font-semibold text-foreground">Next page</p>
              <p className="text-[0.7rem] text-ink-soft">unlocks in 3 lessons</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
