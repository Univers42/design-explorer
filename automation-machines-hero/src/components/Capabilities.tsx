import { CAPABILITIES } from "@/data"
import { Reveal } from "@/components/Reveal"
import { cn } from "@/lib/utils"

const TONE: Record<string, { box: string; on: string }> = {
  primary: {
    box: "bg-[var(--color-primary-container)]",
    on: "text-[var(--color-on-primary-container)]",
  },
  secondary: {
    box: "bg-[var(--color-secondary-container)]",
    on: "text-[var(--color-on-secondary-container)]",
  },
  tertiary: {
    box: "bg-[var(--color-tertiary-container)]",
    on: "text-[var(--color-on-tertiary-container)]",
  },
}

export default function Capabilities() {
  return (
    <section id="capabilities" className="px-4 py-20 sm:px-6 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <span className="inline-flex rounded-full bg-[var(--color-tertiary-container)] px-4 py-1.5 text-sm font-medium text-[var(--color-on-tertiary-container)]">
            Capabilities
          </span>
          <h2 className="mt-5 max-w-2xl text-3xl font-extrabold tracking-tight text-[var(--color-on-background)] sm:text-4xl lg:text-5xl">
            Everything a cell needs, built in.
          </h2>
          <p className="mt-4 max-w-xl text-lg text-[var(--color-on-surface-variant)]">
            No bolt-on safety, no brittle scripts. Each Atria machine ships with
            the full Material control stack from the first cycle.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CAPABILITIES.map((c, i) => {
            const tone = TONE[c.container]
            return (
              <Reveal key={c.title} delay={i * 0.06}>
                <div className="md3-state group h-full cursor-default rounded-[28px] bg-[var(--color-surface-container-low)] p-7 transition-shadow duration-300 hover:md3-elev-3">
                  <span
                    className={cn(
                      "grid size-14 place-items-center rounded-[20px] transition-transform duration-300 ease-[var(--ease-emphasized)] group-hover:scale-110",
                      tone.box,
                      tone.on
                    )}
                  >
                    <c.icon className="size-7" strokeWidth={1.9} />
                  </span>
                  <h3 className="mt-5 text-xl font-bold text-[var(--color-on-surface)]">
                    {c.title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-[var(--color-on-surface-variant)]">
                    {c.body}
                  </p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
