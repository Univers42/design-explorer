import { FadeUp } from "@/components/FadeUp"
import { FEATURES } from "@/data"

export function Features() {
  return (
    <section id="book" className="relative px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <FadeUp className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold tracking-[0.2em] text-fuchsia uppercase">
            About the book
          </p>
          <h2 className="mt-3 font-serif text-4xl font-black tracking-tight sm:text-5xl">
            Held to the light, it{" "}
            <span className="text-gradient">disappears.</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Everything about Book Hero was made to be seen through — a story, a
            world, and an object all cut from the same clear glass.
          </p>
        </FadeUp>

        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          {FEATURES.map((f, i) => (
            <FadeUp key={f.title} delay={i * 0.08}>
              <article className="glass glass-sheen group h-full rounded-3xl p-7 transition-transform duration-300 hover:-translate-y-1">
                <div className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-violet to-fuchsia text-white shadow-[0_10px_24px_-8px_rgba(124,58,237,0.6)]">
                  <f.icon className="size-5.5" />
                </div>
                <h3 className="mt-5 font-serif text-2xl font-bold tracking-tight">
                  {f.title}
                </h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">
                  {f.body}
                </p>
              </article>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
