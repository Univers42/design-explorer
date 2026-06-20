import { Reveal } from "@/components/Reveal"

export function Studio() {
  return (
    <section id="studio" className="relative border-t border-white/10 py-28">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <Reveal>
          <p className="mb-6 flex items-center gap-3 text-xs tracking-[0.4em] text-brass uppercase">
            <span className="h-px w-10 bg-brass/60" />
            The Studio
          </p>
          <h2 className="font-display text-[clamp(2rem,4.5vw,3.4rem)] leading-[1.05] text-balance text-bone">
            We build slowly, so the work outlasts us.
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="space-y-6 text-lg leading-relaxed text-bone/70">
            <p>
              Qelora is a twelve-person atelier working at the meeting point of
              landscape, light and mass. We take few projects each year and give
              each one the time it asks for — drawing every threshold, detailing
              every joint, modelling a full year of sun before a wall is set.
            </p>
            <p>
              Our buildings are read in layers: the plane you stand on, the
              threshold you cross, the distance you are drawn toward. That
              sequence is the whole craft — composing depth so a space discloses
              itself one step at a time.
            </p>
            <p className="border-l border-brass/50 pl-5 font-display text-bone/90 italic">
              “A room should keep a secret until you have earned it.”
              <span className="mt-2 block text-sm tracking-wide text-bone/50 not-italic">
                — Inês Caldas, Founding Partner
              </span>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
