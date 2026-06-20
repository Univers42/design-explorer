import { PRINCIPLES } from "@/data"
import { Reveal } from "./Reveal"

export function Principles() {
  return (
    <section id="building" className="relative scroll-mt-20 bg-marker px-6 py-20 text-paper md:px-12 lg:px-16 lg:py-28">
      <Reveal className="mb-12 max-w-2xl">
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-kraft">
          House rules
        </span>
        <h2 className="font-hand mt-3 text-4xl font-bold leading-[1.05] md:text-5xl">
          Six things we{" "}
          <span className="text-redink">scribbled</span> on the wall.
        </h2>
      </Reveal>

      <ol className="grid gap-px overflow-hidden border-2 border-paper/30 bg-paper/20 sm:grid-cols-2 lg:grid-cols-3">
        {PRINCIPLES.map((p, i) => (
          <Reveal key={p} delay={i * 0.05}>
            <li className="flex h-full items-start gap-4 bg-marker p-6">
              <span className="font-mono text-lg font-bold text-kraft">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="font-hand text-2xl font-bold leading-tight">{p}</span>
            </li>
          </Reveal>
        ))}
      </ol>
    </section>
  )
}
