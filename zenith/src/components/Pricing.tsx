import { Check } from "lucide-react"
import { PRICING } from "@/data"
import { Reveal } from "./Reveal"
import { cn } from "@/lib/utils"

export function Pricing() {
  const go = () =>
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="pricing" className="bg-white">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <Reveal className="max-w-3xl">
          <span className="label text-neutral-500">[ 03 — Pricing ]</span>
          <h2 className="mt-6 font-display text-5xl font-black leading-[0.9] tracking-tight md:text-7xl">
            Plain numbers.
            <br />
            <em className="font-normal italic">No asterisks.</em>
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 border-t border-l border-black lg:grid-cols-3">
          {PRICING.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08}>
              <div
                className={cn(
                  "flex h-full flex-col border-b border-r border-black p-8 md:p-10",
                  p.featured ? "bg-black text-white" : "bg-white text-black"
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="label">{p.name}</span>
                  {p.featured && (
                    <span className="label border border-white px-2 py-1 text-[0.6rem]">
                      Most chosen
                    </span>
                  )}
                </div>

                <div className="mt-8 flex items-baseline gap-2">
                  {p.price !== "Talk" && (
                    <span className="font-mono text-xl">$</span>
                  )}
                  <span className="font-display text-6xl font-black tracking-tight md:text-7xl">
                    {p.price}
                  </span>
                  <span
                    className={cn(
                      "font-mono text-xs",
                      p.featured ? "text-white/60" : "text-neutral-500"
                    )}
                  >
                    {p.cadence}
                  </span>
                </div>

                <p
                  className={cn(
                    "mt-5 font-body text-base leading-relaxed",
                    p.featured ? "text-white/70" : "text-neutral-600"
                  )}
                >
                  {p.blurb}
                </p>

                <ul className="mt-8 flex flex-1 flex-col gap-4">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 font-body text-sm">
                      <Check className="mt-0.5 size-4 shrink-0" strokeWidth={2.5} />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={go}
                  className={cn(
                    "label mt-10 w-full border-2 px-6 py-4 cursor-pointer transition-none",
                    p.featured
                      ? "border-white bg-white text-black hover:bg-transparent hover:text-white"
                      : "border-black bg-black text-white hover:bg-white hover:text-black"
                  )}
                >
                  {p.cta}
                </button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
