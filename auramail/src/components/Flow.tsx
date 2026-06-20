import { Reveal } from "./Reveal"
import { STEPS } from "@/data"

export function Flow() {
  return (
    <section id="flow" className="relative border-y-[3px] border-black bg-[var(--accent-blue)] text-white">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28">
        <Reveal className="mb-14 max-w-3xl">
          <span className="inline-block border-[3px] border-white bg-white px-3 py-1 font-mono text-xs font-bold uppercase tracking-tight text-[var(--accent-blue)]">
            // The flow
          </span>
          <h2 className="mt-5 font-display text-[clamp(2rem,6vw,4rem)] font-bold uppercase leading-[0.9] tracking-brutal">
            ZERO TO
            <br />
            <span className="text-stroke-paper" style={{ color: "var(--accent-blue)" }}>
              INBOX ZERO
            </span>{" "}
            IN FOUR.
          </h2>
        </Reveal>

        <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <Reveal key={s.no} delay={i * 0.07}>
              <li className="lift-brut h-full border-[3px] border-black bg-[var(--paper)] p-6 text-black shadow-[8px_8px_0_0_#000]">
                <div className="flex items-center justify-between border-b-[3px] border-black pb-3">
                  <span className="font-mono text-xs font-bold uppercase tracking-tight">
                    {s.no}
                  </span>
                  <span className="grid h-9 w-9 place-items-center border-[3px] border-black bg-[var(--accent-yellow)] font-display text-lg font-bold">
                    {i + 1}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold uppercase tracking-brutal">
                  {s.title}
                </h3>
                <p className="mt-2 font-mono text-sm leading-relaxed text-[var(--muted-foreground)]">
                  {s.body}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
