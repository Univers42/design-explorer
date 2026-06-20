import { useReveal } from "@/lib/useReveal"

const STATS = [
  ["40", "hands per coat"],
  ["22", "measurements taken"],
  ["1932", "house founded"],
  ["6—8", "weeks, made-to-measure"],
]

export function Atelier() {
  const ref = useReveal<HTMLElement>()

  return (
    <section id="atelier" ref={ref} className="border-b border-rule bg-paper-deep">
      <div className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6 lg:px-10 lg:py-20">
        {/* Feature header */}
        <div className="reveal grid grid-cols-1 gap-6 border-b border-rule pb-8 lg:grid-cols-12">
          <div className="lg:col-span-2">
            <p className="folio">№ 03</p>
          </div>
          <div className="lg:col-span-7">
            <p className="eyebrow eyebrow-accent mb-4">The Atelier · Feature</p>
            <h2 className="display text-[clamp(2.4rem,5.5vw,4.8rem)] font-black text-ink">
              Forty Hands,
              <br />
              <span className="italic font-medium">One Coat.</span>
            </h2>
          </div>
          <div className="flex items-end lg:col-span-3">
            <p className="eyebrow">by Camille Ferrand · 8 min read</p>
          </div>
        </div>

        {/* Body — two-column justified with a drop cap */}
        <article className="reveal mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="dropcap columns-editorial text-[0.98rem] leading-relaxed text-ink-soft">
              In a quiet courtyard off the Rue Saint-Honoré, a single overcoat
              begins its life as a forty-piece paper pattern. It will pass
              through the hands of cutters, basters, pressers, and finishers
              before it ever meets a hanger. Nothing here is hurried. The cloth
              is rested between stages, the seams pressed open by hand, the
              canvas stitched — never fused — so the coat learns the shape of the
              body that will wear it. This is the slow grammar of the house: that
              luxury is not loud, but legible. Every garment carries a folio
              number, a quiet signature of the workshop that made it, and the
              promise that it can be unpicked, repaired, and worn for a lifetime.
              We do not chase the season. We answer to it.
            </p>

            <blockquote className="pullquote my-8 border-l-2 border-accent pl-6 text-ink">
              “We do not chase the season. We answer to it.”
            </blockquote>

            <p className="text-[0.98rem] leading-relaxed text-ink-soft">
              The Editorial Issue gathers a year of that work into one rail —
              ready-to-wear cut from the same patterns our made-to-measure clients
              know by heart, finished to the same standard, and priced to be kept,
              not replaced.
            </p>
          </div>

          {/* Stat sidebar — editorial marginalia */}
          <aside className="lg:col-span-4">
            <div className="border-t-2 border-ink">
              {STATS.map(([n, l]) => (
                <div
                  key={l}
                  className="flex items-baseline justify-between border-b border-rule-faint py-4"
                >
                  <span className="font-display text-3xl font-black text-ink">{n}</span>
                  <span className="eyebrow max-w-[55%] text-right normal-case tracking-normal">
                    {l}
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-5 text-sm leading-relaxed text-ink-faint">
              MAISON ÉCLAT is designed in Paris and made between our Paris atelier
              and partner workshops in Florence.
            </p>
          </aside>
        </article>
      </div>
    </section>
  )
}
