import { FEATURES } from "@/data"
import { Reveal } from "./Reveal"
import { cn } from "@/lib/utils"

const COLOR: Record<string, string> = {
  red: "bg-bau-red text-bau-paper",
  blue: "bg-bau-blue text-bau-paper",
  yellow: "bg-bau-yellow text-bau-ink",
}

export function Features() {
  return (
    <section id="features" className="relative scroll-mt-24 px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-12 max-w-3xl">
          <span className="bau-chip">Capabilities</span>
          <h2 className="mt-4 text-[clamp(2.2rem,6vw,4rem)]">
            Built from
            <br />
            <span className="bg-bau-ink px-2 text-bau-paper">primary blocks.</span>
          </h2>
          <p className="mt-4 max-w-xl font-body text-bau-ink/75">
            Every feature is a self-contained module — composable, functional and
            honest about what it does. No decoration without purpose.
          </p>
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => {
            const Icon = f.icon
            return (
              <Reveal key={f.title} delay={i * 0.06}>
                <article className="group h-full border-[3px] border-bau-ink bg-bau-paper p-6 shadow-[6px_6px_0px_0px_#141414] transition-none hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[3px_3px_0px_0px_#141414]">
                  <div
                    className={cn(
                      "mb-5 flex size-14 items-center justify-center border-[3px] border-bau-ink",
                      COLOR[f.color]
                    )}
                  >
                    <Icon className="size-7" />
                  </div>
                  <h3 className="text-xl">{f.title}</h3>
                  <p className="mt-3 font-body text-sm leading-relaxed text-bau-ink/75">
                    {f.body}
                  </p>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
