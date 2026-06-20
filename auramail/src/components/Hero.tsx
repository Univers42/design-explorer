import { motion, useReducedMotion } from "motion/react"
import { ArrowRight, Check, Star, Sparkles } from "lucide-react"
import { Button } from "./ui/button"

const inboxRows = [
  { from: "STRIPE", subj: "Your payout of $4,210 is on the way", tag: "AUTO", tone: "green", read: true },
  { from: "MAYA (CO-FOUNDER)", subj: "re: launch plan — need your call by 5pm", tag: "REPLY", tone: "red", read: false },
  { from: "PRODUCT DIGEST", subj: "12 stories you can skip today", tag: "MUTED", tone: "blue", read: true },
  { from: "GITHUB", subj: "3 PRs waiting on your review", tag: "LATER", tone: "yellow", read: false },
]

const toneMap: Record<string, string> = {
  green: "bg-[var(--accent-green)] text-black",
  red: "bg-[var(--accent-red)] text-white",
  blue: "bg-[var(--accent-blue)] text-white",
  yellow: "bg-[var(--accent-yellow)] text-black",
}

export function Hero() {
  const reduce = useReducedMotion()

  return (
    <section id="top" className="relative overflow-hidden">
      {/* hazard top strip */}
      <div className="hazard h-3 w-full border-b-[3px] border-black" aria-hidden />

      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 pb-20 pt-14 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:pt-20">
        {/* LEFT — copy */}
        <div className="relative z-10">
          <div className="inline-flex -rotate-2 items-center gap-2 border-[3px] border-black bg-[var(--accent-yellow)] px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-tight shadow-brut-sm">
            <Sparkles className="size-4" /> AI email, with the volume turned down
          </div>

          <h1 className="mt-6 font-display text-[clamp(2.75rem,9vw,6.5rem)] font-bold uppercase leading-[0.86] tracking-brutal">
            <span className="block">THE INBOX</span>
            <span className="my-1 inline-block bg-[var(--accent-blue)] px-2 text-white shadow-brut">
              THAT WORKS
            </span>
            <span className="block">
              <span className="text-stroke">YOU.</span> NOT THE
            </span>
            <span className="block">OTHER WAY.</span>
          </h1>

          <p className="mt-7 max-w-md border-l-[6px] border-black pl-4 font-mono text-base leading-relaxed text-[var(--muted-foreground)] sm:text-lg">
            AuraMail is the brutally fast AI email client. Triage in seconds,
            draft in one keystroke, hit inbox zero before lunch.{" "}
            <span className="bg-black px-1 font-bold text-[var(--accent-yellow)]">
              No fluff. No noise.
            </span>
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Button size="lg" variant="primary" asChild>
              <a href="#download">
                Download free <ArrowRight className="size-5 stroke-[3]" />
              </a>
            </Button>
            <Button size="lg" variant="paper" asChild>
              <a href="#flow">See how it works</a>
            </Button>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-xs font-bold uppercase">
            <span className="flex items-center gap-1.5">
              <span className="flex">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="size-4 fill-black stroke-black" />
                ))}
              </span>
              4.9 / 5
            </span>
            <span className="flex items-center gap-1.5">
              <Check className="size-4 stroke-[3] text-[var(--accent-blue)]" /> 38,000+ users
            </span>
            <span className="flex items-center gap-1.5">
              <Check className="size-4 stroke-[3] text-[var(--accent-blue)]" /> Free, forever tier
            </span>
          </div>
        </div>

        {/* RIGHT — brutalist email client mock */}
        <div className="relative z-10 lg:pt-6">
          {/* big offset shadow plate behind */}
          <div className="absolute inset-0 translate-x-3 translate-y-3 bg-[var(--accent-red)] sm:translate-x-5 sm:translate-y-5" aria-hidden />

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={reduce ? {} : { opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.2, 0.9, 0.2, 1] }}
            className="relative border-[3px] border-black bg-white"
          >
            {/* window chrome */}
            <div className="flex items-center justify-between border-b-[3px] border-black bg-[var(--accent-yellow)] px-4 py-2.5">
              <div className="flex items-center gap-2">
                <span className="h-3.5 w-3.5 border-[2px] border-black bg-[var(--accent-red)]" />
                <span className="h-3.5 w-3.5 border-[2px] border-black bg-white" />
                <span className="h-3.5 w-3.5 border-[2px] border-black bg-black" />
              </div>
              <span className="font-mono text-xs font-bold uppercase tracking-tight">
                auramail — inbox (2 left)
              </span>
            </div>

            {/* toolbar */}
            <div className="flex items-center gap-2 border-b-[3px] border-black bg-[var(--paper-2)] px-3 py-2">
              {["⌘ ALL", "↩ REPLY", "z SNOOZE", "e ARCHIVE"].map((k) => (
                <span
                  key={k}
                  className="border-[2px] border-black bg-white px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-tight"
                >
                  {k}
                </span>
              ))}
            </div>

            {/* rows */}
            <ul className="divide-y-[3px] divide-black">
              {inboxRows.map((r, i) => (
                <motion.li
                  key={r.from}
                  initial={reduce ? false : { opacity: 0, x: 18 }}
                  animate={reduce ? {} : { opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.15 + i * 0.08 }}
                  className={`group flex cursor-pointer items-center gap-3 px-4 py-3.5 transition-none hover:bg-[var(--accent-yellow)] ${
                    r.read ? "opacity-70" : ""
                  }`}
                >
                  <span
                    className={`grid h-9 w-9 shrink-0 place-items-center border-[2px] border-black font-display text-sm font-bold ${
                      toneMap[r.tone]
                    }`}
                  >
                    {r.from[0]}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-display text-sm font-bold uppercase tracking-tight">
                      {r.from}
                    </span>
                    <span className="block truncate font-mono text-xs text-[var(--muted-foreground)]">
                      {r.subj}
                    </span>
                  </span>
                  <span
                    className={`shrink-0 border-[2px] border-black px-2 py-0.5 font-mono text-[10px] font-bold uppercase ${
                      toneMap[r.tone]
                    }`}
                  >
                    {r.tag}
                  </span>
                </motion.li>
              ))}
            </ul>

            {/* AI footer bar */}
            <div className="flex items-center justify-between gap-2 border-t-[3px] border-black bg-black px-4 py-3">
              <span className="font-mono text-xs font-bold uppercase text-[var(--accent-yellow)] cursor-blink">
                AI drafted 2 replies
              </span>
              <span className="border-[2px] border-[var(--accent-yellow)] bg-[var(--accent-yellow)] px-2 py-1 font-mono text-[10px] font-bold uppercase text-black">
                ⌘↵ to send
              </span>
            </div>
          </motion.div>

          {/* rotated stamp */}
          <div className="absolute -bottom-6 -left-5 -rotate-12 border-[3px] border-black bg-[var(--accent-green)] px-4 py-2 font-display text-lg font-bold uppercase tracking-brutal shadow-brut-sm">
            Inbox: 0
          </div>
        </div>
      </div>
    </section>
  )
}
