import { FadeIn } from "./FadeIn"
import { STATS } from "@/data"

export function About() {
  return (
    <section id="about" className="relative bg-stage py-24 md:py-36">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
          <FadeIn>
            <p className="flex items-center gap-3 text-sm uppercase tracking-[0.3em] text-ink-dim">
              <span className="h-px w-10 bg-line-strong" /> About
            </p>
            <h2 className="silver-text-soft mt-6 text-4xl font-extrabold uppercase leading-[0.95] tracking-tight sm:text-5xl md:text-6xl">
              I turn products
              <br /> into things you
              <br /> can spin.
            </h2>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="max-w-xl space-y-6 text-lg font-light leading-relaxed text-ink/90">
              <p>
                I&apos;m Jack — a 3D creator obsessed with the moment a product first
                rotates on screen. Eight years in, I build hero assets that feel
                touchable: clean topology, physically-based materials and lighting
                that flatters every angle of the orbit.
              </p>
              <p>
                My work lives where modeling meets the web — interactive previews,
                configurators and AR quick-looks that let people drag, zoom and
                switch finishes before anything ships. The model above? Drag it.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-stage border border-line bg-line sm:grid-cols-4">
              {STATS.map((s) => (
                <div key={s.label} className="bg-stage-2 p-5 text-center sm:p-6">
                  <div className="silver-text text-3xl font-black sm:text-4xl">
                    {s.value}
                  </div>
                  <div className="mt-2 text-[0.7rem] uppercase tracking-wider text-ink-dim">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
