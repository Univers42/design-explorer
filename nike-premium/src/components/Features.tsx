import { FadeUp } from "./FadeUp"
import { FEATURES } from "@/data"

export function Features() {
  return (
    <section id="tech" className="scroll-mt-24 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <FadeUp>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-volt">
            The technology
          </p>
          <h2 className="mt-3 max-w-2xl text-4xl font-extrabold tracking-tight sm:text-5xl">
            Every gram tuned for{" "}
            <span className="font-serif italic text-volt">forward motion</span>.
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            Six systems engineered to work as one — so the energy you put down
            is the energy you get back.
          </p>
        </FadeUp>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => {
            const Icon = f.icon
            return (
              <FadeUp key={f.title} delay={(i % 3) * 0.08}>
                <article className="group h-full rounded-2xl border border-white/10 bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-volt/40 hover:shadow-2xl hover:shadow-black/40">
                  <div className="grid size-12 place-items-center rounded-xl bg-volt/10 text-volt transition-colors group-hover:bg-volt group-hover:text-[#08080a]">
                    <Icon className="size-6" />
                  </div>
                  <h3 className="mt-5 text-xl font-bold">{f.title}</h3>
                  <p className="mt-2 text-muted-foreground">{f.body}</p>
                </article>
              </FadeUp>
            )
          })}
        </div>
      </div>
    </section>
  )
}
