import { FadeUp } from "@/components/FadeUp"
import { EXCERPT } from "@/data"
import { ICON_QUOTE } from "@/data"

export function Excerpt() {
  return (
    <section id="excerpt" className="relative px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-4xl">
        <FadeUp>
          <article className="glass-strong glass-sheen relative overflow-hidden rounded-[2.2rem] p-8 sm:p-14">
            <ICON_QUOTE className="absolute -top-4 -right-2 size-32 text-violet/10" />
            <p className="text-sm font-semibold tracking-[0.2em] text-fuchsia uppercase">
              Read the opening
            </p>
            <h2 className="mt-3 font-serif text-3xl font-black tracking-tight sm:text-4xl">
              {EXCERPT.chapter} — <span className="italic">{EXCERPT.title}</span>
            </h2>

            <div className="mt-8 space-y-5">
              {EXCERPT.paragraphs.map((p, i) => (
                <p
                  key={i}
                  className="font-serif text-lg leading-relaxed text-foreground/85 first-letter:float-left first-letter:mr-2 first-letter:mt-1 first-letter:font-black first-letter:leading-none first-letter:text-violet first-of-type:first-letter:text-6xl"
                >
                  {p}
                </p>
              ))}
            </div>

            <div className="mt-10 flex items-center gap-4 border-t border-white/50 pt-6">
              <div className="grid size-12 place-items-center rounded-full bg-gradient-to-br from-coral to-fuchsia font-serif text-lg font-black text-white">
                MV
              </div>
              <div>
                <p className="font-semibold">Mara Voss</p>
                <p className="text-sm text-muted-foreground">
                  Author of Book Hero
                </p>
              </div>
            </div>
          </article>
        </FadeUp>
      </div>
    </section>
  )
}
