import { STEPS } from "@/data"
import { Reveal } from "@/components/Reveal"
import { SectionHead } from "@/components/SectionHead"

const ACCENTS = ["bg-buzz text-ink", "bg-flame text-paper", "bg-sky text-paper", "bg-mint text-paper"]

/* Flat process: numbered solid blocks, hard borders, color-blocked steps. */
export function Process() {
  return (
    <section id="process" className="bg-cloud py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHead
          kicker="The process"
          title="From zero to For-You page in four moves"
          sub="A repeatable system, not luck. Here's exactly how the Buzzentic flywheel spins up."
        />

        <div className="mt-12 grid grid-cols-1 gap-0 border-2 border-ink md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <Reveal key={s.no} delay={(i % 4) * 0.06}>
              <div className="flex h-full flex-col border-2 border-ink bg-paper">
                <div
                  className={`flex items-center justify-between px-6 py-5 ${ACCENTS[i % ACCENTS.length]}`}
                >
                  <span className="font-sans text-4xl font-black leading-none">{s.no}</span>
                  <span className="text-xs font-bold uppercase tracking-[0.16em]">Step</span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-extrabold tracking-tight">{s.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink/70">{s.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
