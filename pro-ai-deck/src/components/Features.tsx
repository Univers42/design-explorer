import { features } from "@/data"
import { Reveal } from "@/components/Reveal"

export function Features() {
  return (
    <section id="features" className="px-4 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-sm uppercase tracking-widest text-voice">
            One conversation, every modality
          </p>
          <h2 className="font-display mt-3 text-4xl font-bold tracking-tightest md:text-5xl">
            Built to be heard
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Voice leads. Text, files and visuals follow. Every capability has a
            visible control too — voice-first never means voice-only.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.06}>
              <article className="group ambient-card h-full rounded-3xl p-6 transition-transform duration-300 hover:-translate-y-1">
                <span className="grid size-12 place-items-center rounded-2xl bg-secondary text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                  <f.icon className="size-6" />
                </span>
                <h3 className="font-display mt-5 text-xl font-semibold tracking-tight">
                  {f.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
                  {f.desc}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
