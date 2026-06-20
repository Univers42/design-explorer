import { FadeUp } from "@/components/FadeUp"
import { Check, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { EDITIONS } from "@/data"
import { cn } from "@/lib/utils"

export function Editions() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="editions" className="relative px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <FadeUp className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold tracking-[0.2em] text-fuchsia uppercase">
            Editions
          </p>
          <h2 className="mt-3 font-serif text-4xl font-black tracking-tight sm:text-5xl">
            Choose your <span className="text-gradient">window in.</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Read it tonight, or hold the collector's object to the light. Every
            edition ships from the first print run.
          </p>
        </FadeUp>

        <div className="mt-14 grid items-stretch gap-5 lg:grid-cols-3">
          {EDITIONS.map((e, i) => (
            <FadeUp key={e.name} delay={i * 0.08} className="h-full">
              <div
                className={cn(
                  "glass glass-sheen relative flex h-full flex-col rounded-[2rem] p-7",
                  e.highlight &&
                    "glass-strong lg:-mt-4 lg:mb-[-1rem] ring-2 ring-fuchsia/40"
                )}
              >
                {e.highlight && (
                  <span className="absolute -top-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-gradient-to-br from-violet to-fuchsia px-4 py-1.5 text-xs font-bold text-white shadow-[0_8px_20px_-6px_rgba(192,38,211,0.7)]">
                    <Sparkles className="size-3.5" />
                    Most loved
                  </span>
                )}
                <h3 className="font-serif text-2xl font-bold tracking-tight">
                  {e.name}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">{e.tagline}</p>
                <div className="mt-5 flex items-end gap-1">
                  <span className="font-serif text-5xl font-black">
                    {e.price}
                  </span>
                </div>

                <ul className="mt-6 flex-1 space-y-3">
                  {e.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-gradient-to-br from-violet/90 to-fuchsia/90 text-white">
                        <Check className="size-3" />
                      </span>
                      <span className="text-foreground/85">{f}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  className="mt-7 w-full"
                  variant={e.highlight ? "default" : "glass"}
                  onClick={() => go("#preorder")}
                >
                  {e.cta}
                </Button>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
