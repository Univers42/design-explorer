import { useState } from "react"
import { ArrowUpRight } from "lucide-react"
import { MACHINES } from "@/data"
import { Reveal } from "@/components/Reveal"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export default function Machines() {
  const [active, setActive] = useState(0)
  const m = MACHINES[active]

  return (
    <section
      id="machines"
      className="bg-[var(--color-surface-container-low)] px-4 py-20 sm:px-6 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <span className="inline-flex rounded-full bg-[var(--color-primary-container)] px-4 py-1.5 text-sm font-medium text-[var(--color-on-primary-container)]">
            The machines
          </span>
          <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-[var(--color-on-background)] sm:text-4xl lg:text-5xl">
            One control core. Three bodies.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          {/* segmented chips (MD3 choice chips) */}
          <Reveal>
            <div className="flex flex-col gap-3">
              {MACHINES.map((mac, i) => (
                <button
                  key={mac.name}
                  onClick={() => setActive(i)}
                  className={cn(
                    "md3-state group flex cursor-pointer items-center gap-4 rounded-[24px] px-5 py-4 text-left transition-all duration-300 ease-[var(--ease-emphasized)]",
                    active === i
                      ? "bg-[var(--color-secondary-container)] md3-elev-2"
                      : "bg-[var(--color-surface-container-lowest)] md3-elev-1"
                  )}
                  aria-pressed={active === i}
                >
                  <span
                    className={cn(
                      "grid size-12 place-items-center rounded-2xl transition-colors",
                      active === i
                        ? "bg-[var(--color-primary)] text-[var(--color-on-primary)]"
                        : "bg-[var(--color-surface-container-high)] text-[var(--color-on-surface-variant)]"
                    )}
                  >
                    <mac.icon className="size-6" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-bold text-[var(--color-on-surface)]">
                      {mac.name}
                    </p>
                    <p className="text-sm text-[var(--color-on-surface-variant)]">
                      {mac.tag}
                    </p>
                  </div>
                  <ArrowUpRight
                    className={cn(
                      "ml-auto size-5 transition-all",
                      active === i
                        ? "text-[var(--color-primary)] opacity-100"
                        : "opacity-0 group-hover:opacity-60"
                    )}
                  />
                </button>
              ))}
            </div>
          </Reveal>

          {/* detail card */}
          <Reveal delay={0.1}>
            <div
              key={m.name}
              className="overflow-hidden rounded-[28px] bg-[var(--color-surface-container-lowest)] p-8 md3-elev-3"
            >
              <div className="grid h-40 place-items-center rounded-[24px] bg-[var(--color-primary-container)]">
                <m.icon
                  className="size-20 text-[var(--color-on-primary-container)] md3-float"
                  strokeWidth={1.4}
                />
              </div>
              <h3 className="mt-6 text-2xl font-extrabold text-[var(--color-on-surface)]">
                {m.name}
              </h3>
              <p className="mt-2 text-[var(--color-on-surface-variant)]">
                {m.blurb}
              </p>
              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="rounded-[20px] bg-[var(--color-tertiary-container)] px-5 py-4">
                  <p className="font-mono text-2xl font-semibold text-[var(--color-on-tertiary-container)]">
                    {m.reach}
                  </p>
                  <p className="text-sm text-[var(--color-on-tertiary-container)]/70">
                    Reach
                  </p>
                </div>
                <div className="rounded-[20px] bg-[var(--color-secondary-container)] px-5 py-4">
                  <p className="font-mono text-2xl font-semibold text-[var(--color-on-secondary-container)]">
                    {m.payload}
                  </p>
                  <p className="text-sm text-[var(--color-on-secondary-container)]/70">
                    Payload
                  </p>
                </div>
              </div>
              <Button
                variant="filled"
                className="mt-6 w-full"
                onClick={() =>
                  document
                    .querySelector("#contact")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Spec this machine
                <ArrowUpRight className="size-5" />
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
