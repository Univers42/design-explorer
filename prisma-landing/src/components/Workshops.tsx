import { Reveal } from "./Reveal"
import { Marquee } from "./Marquee"
import { WORKSHOPS } from "@/data"
import { Ticket, Check } from "lucide-react"

export function Workshops() {
  const scroll = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="workshops" className="relative overflow-hidden border-b-4 border-ink bg-chaos-cyan py-20">
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-30" />

      {/* programs marquee */}
      <div id="programs" className="absolute inset-x-0 top-0 border-b-4 border-ink bg-ink py-2">
        <Marquee reverse>
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} className="mx-6 font-archivo text-sm uppercase tracking-widest text-chaos-lime">
              FREE FOR MEMBERS ✦ NO PORTFOLIO NEEDED ✦ BRING THE MESS ✦ SHOW UP ✦
            </span>
          ))}
        </Marquee>
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 pt-10 sm:px-6">
        <Reveal rotate={-1}>
          <span className="inline-block rotate-[2deg] border-[3px] border-ink bg-chaos-yellow px-3 py-1 font-mono text-xs font-bold uppercase shadow-[4px_4px_0_0_#0a0a0a]">
            * WORKSHOPS &amp; PROGRAMS
          </span>
        </Reveal>
        <Reveal delay={0.05} className="mt-5">
          <h2 className="font-anton text-5xl uppercase leading-[0.9] tracking-tight text-ink sm:text-7xl">
            LEARN LOUD.{" "}
            <span className="bg-chaos-pink px-2 text-chaos-cream">PAY NOTHING.</span>
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {WORKSHOPS.map((w, i) => (
            <Reveal key={w.title} delay={0.08 * i} rotate={i % 2 ? -2 : 2}>
              <div
                className="flex h-full flex-col border-4 border-ink p-6 shadow-brut-lg"
                style={{ background: w.color }}
              >
                <div className="flex items-center justify-between">
                  <Ticket className="h-8 w-8 text-chaos-cream" strokeWidth={2.5} />
                  <span className="rotate-[-4deg] border-[3px] border-ink bg-chaos-cream px-3 py-1 font-bungee text-lg text-ink shadow-[3px_3px_0_0_#0a0a0a]">
                    {w.price}
                  </span>
                </div>
                <h3 className="mt-5 font-anton text-3xl uppercase text-chaos-cream">{w.title}</h3>
                <p className="mt-1 font-mono text-xs font-bold uppercase tracking-wide text-chaos-cream/90">
                  {w.meta}
                </p>
                <ul className="mt-4 space-y-1.5">
                  {["Gear provided", "Beginners encouraged", "Ship something same day"].map((p) => (
                    <li key={p} className="flex items-center gap-2 font-grotesk text-sm font-medium text-chaos-cream">
                      <Check className="h-4 w-4 shrink-0" strokeWidth={3} /> {p}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => scroll("#inquiries")}
                  className="mt-auto inline-flex cursor-pointer items-center justify-center gap-2 border-[3px] border-ink bg-chaos-cream px-4 py-2.5 font-archivo text-xs uppercase tracking-wide text-ink shadow-brut transition-transform hover:-translate-y-0.5 active:translate-x-1 active:translate-y-1 active:shadow-none"
                  style={{ marginTop: "1.25rem" }}
                >
                  Grab a spot
                </button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
