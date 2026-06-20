import { ArrowDownRight, ArrowUpRight } from "lucide-react"
import { RunwayReel } from "@/components/RunwayReel"

export function Hero() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <section className="relative border-b border-rule">
      {/* Cover folio bar */}
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-4 py-3 sm:px-6 lg:px-10">
        <span className="folio">№ 01 — Cover Story</span>
        <span className="folio hidden sm:block">Autumn · MMXXVI</span>
        <span className="folio">Paris</span>
      </div>

      <div className="mx-auto grid max-w-[1400px] grid-cols-1 border-t border-rule lg:grid-cols-12">
        {/* LEFT — editorial text column (asymmetric: 7 of 12) */}
        <div className="relative flex flex-col justify-between border-rule px-4 py-10 sm:px-6 lg:col-span-7 lg:border-r lg:px-10 lg:py-14">
          <div>
            <p className="eyebrow eyebrow-accent mb-6">The Cover · Autumn Collection</p>

            <h1 className="display text-[clamp(3rem,8.5vw,7.5rem)] font-black text-ink">
              The Cut
              <br />
              of <span className="italic font-medium">Shadow</span>
              <span className="text-accent">.</span>
            </h1>

            {/* Lede with drop cap, set in an editorial measure */}
            <p className="dropcap mt-8 max-w-xl text-[1.02rem] leading-relaxed text-ink-soft">
              A wardrobe read at dusk: long, deliberate lines, deep vermillion,
              and the architecture of restraint. This season MAISON ÉCLAT cuts
              the city into cloth — tailored, hand-finished, and unmistakably
              the house.
            </p>
          </div>

          {/* Byline + CTAs */}
          <div className="mt-10 flex flex-col gap-7">
            <div className="flex items-center gap-4 text-ink-faint">
              <span className="eyebrow">Styled by Inès Dupré</span>
              <span className="h-3 w-px bg-rule-faint" />
              <span className="eyebrow">Photographed in Paris</span>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => go("#collection")}
                className="btn-ink group inline-flex cursor-pointer items-center gap-2 px-7 py-3.5"
              >
                Shop the Issue
                <ArrowDownRight
                  size={15}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                />
              </button>
              <button
                onClick={() => go("#atelier")}
                className="btn-outline-ink group inline-flex cursor-pointer items-center gap-2 px-7 py-3.5"
              >
                Read the Story
                <ArrowUpRight
                  size={15}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT — large runway image plate (5 of 12) */}
        <div className="relative min-h-[58vh] lg:col-span-5 lg:min-h-0">
          <div className="absolute inset-0">
            <RunwayReel />
          </div>
        </div>
      </div>

      {/* Pull-quote band under the cover — print signature */}
      <div className="mx-auto max-w-[1400px] border-t border-rule px-4 py-8 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
          <p className="folio lg:col-span-2">An editor writes —</p>
          <blockquote className="pullquote lg:col-span-8">
            “Elegance is not what you add. It is the seam you are brave enough
            to leave bare.”
          </blockquote>
          <p className="eyebrow text-right lg:col-span-2">— A. Éclat</p>
        </div>
      </div>
    </section>
  )
}
