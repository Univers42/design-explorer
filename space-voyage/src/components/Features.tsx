import { Reveal } from "@/components/Reveal"
import { SectionHead } from "@/components/SectionHead"
import { FEATURES } from "@/data"

export function Features() {
  return (
    <section id="innovation" className="relative scroll-mt-24 px-4 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHead
          eyebrow="The craft"
          title={
            <>
              Spacefaring, but it still smells of{" "}
              <span className="ink-underline">soil</span>.
            </>
          }
          blurb="We build the long journey out of warm, honest materials — clay, sandstone, hemp glass and living green. No cold steel cathedrals here."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.08}>
              <article className="group h-full rounded-leaf border border-border bg-card p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
                <div className="mb-5 grid size-13 place-items-center rounded-organic bg-secondary text-clay transition-transform duration-500 group-hover:rotate-6">
                  <f.icon className="size-6" />
                </div>
                <h3 className="font-serif text-2xl text-bark">{f.title}</h3>
                <p className="mt-3 leading-relaxed text-bark-soft">{f.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
