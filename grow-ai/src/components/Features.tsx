import { FadeUp } from "@/components/FadeUp"
import { features } from "@/data"

export function Features() {
  return (
    <section id="features" className="scroll-mt-24 px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <FadeUp className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.15em] text-primary">
            Platform
          </p>
          <h2 className="text-display mt-3 text-4xl font-semibold tracking-tight md:text-5xl">
            An AI hiring team that never sleeps
          </h2>
          <p className="mt-4 text-muted-foreground">
            Six specialized agents handle the heavy lifting of talent
            acquisition — so your recruiters do the work only humans can.
          </p>
        </FadeUp>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <FadeUp key={f.title} delay={(i % 3) * 0.08} className="h-full">
              <div className="group relative h-full overflow-hidden rounded-2xl glass p-7 transition-colors hover:border-primary/40">
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-10 -top-10 size-32 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-60 [background:radial-gradient(circle,hsl(262_83%_58%/0.5),transparent_70%)]"
                />
                <div className="relative grid size-11 place-items-center rounded-xl bg-primary/15 text-primary ring-1 ring-primary/25">
                  <f.icon className="size-5" />
                </div>
                <h3 className="relative mt-5 text-lg font-semibold">
                  {f.title}
                </h3>
                <p className="relative mt-2 text-sm leading-relaxed text-muted-foreground">
                  {f.blurb}
                </p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
