import { FEATURES } from "@/data"
import { FadeUp } from "./FadeUp"
import { cn } from "@/lib/utils"

const SHADOW: Record<string, string> = {
  kraft: "shadow-stamp-kraft",
  moss: "shadow-stamp",
  clay: "shadow-stamp-clay",
  ink: "shadow-stamp-ink",
}
const ICON_BG: Record<string, string> = {
  kraft: "bg-kraft",
  moss: "bg-moss",
  clay: "bg-clay",
  ink: "bg-ink text-paper",
}
const ROT = ["rot-1", "rot-2", "rot-3", "rot-4", "rot-1", "rot-2"]

export function Features() {
  return (
    <section id="explore" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="mb-14 max-w-2xl">
        <FadeUp>
          <p className="mb-3 inline-block -rotate-1 border-[2.5px] border-marker bg-highlight px-3 py-1 font-mono-raw text-xs font-bold uppercase tracking-wider text-marker shadow-stamp">
            What's inside
          </p>
        </FadeUp>
        <FadeUp delay={0.1}>
          <h2 className="font-display text-4xl font-extrabold leading-[0.98] tracking-tight text-marker sm:text-5xl">
            Everything your money needs.{" "}
            <span className="font-hand text-clay">Nothing it doesn't.</span>
          </h2>
        </FadeUp>
      </div>

      <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((f, i) => {
          const Icon = f.icon
          return (
            <FadeUp key={f.title} delay={(i % 3) * 0.08}>
              <article
                className={cn(
                  "sketch-box animate-jitter group flex h-full flex-col bg-paper p-6",
                  SHADOW[f.color],
                  ROT[i]
                )}
              >
                <div className="mb-5 flex items-center justify-between">
                  <span
                    className={cn(
                      "grid size-12 place-items-center border-[2.5px] border-marker",
                      ICON_BG[f.color]
                    )}
                  >
                    <Icon className="size-6" strokeWidth={2.2} />
                  </span>
                  <span className="font-mono-raw text-2xl font-bold text-pencil/40">
                    {f.tag}
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-marker">
                  {f.title}
                </h3>
                <p className="mt-2 font-mono-raw text-sm leading-relaxed text-pencil">
                  {f.body}
                </p>
              </article>
            </FadeUp>
          )
        })}
      </div>
    </section>
  )
}
