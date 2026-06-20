import { useEffect, useState } from "react"
import { ArrowRight, Sparkles } from "lucide-react"
import { HERO_PRODUCT } from "@/data"
import { SectionVideo } from "./SectionVideo"
import { Daisy, Sprig } from "./Daisy"

export function Hero() {
  const [v, setV] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setV(true), 150)
    return () => clearTimeout(t)
  }, [])

  const anim = (delay: number, y = 24) => ({
    opacity: v ? 1 : 0,
    transform: v ? "translateY(0)" : `translateY(${y}px)`,
    transition: `opacity 1100ms cubic-bezier(0.22,1,0.36,1) ${delay}ms, transform 1100ms cubic-bezier(0.22,1,0.36,1) ${delay}ms`,
  })

  return (
    <section
      id="top"
      className="relative flex min-h-screen w-full flex-col justify-end overflow-hidden"
    >
      {/* full-bleed meadow video */}
      <SectionVideo
        src="/hero.mp4"
        className="absolute inset-0 h-full w-full"
        overlayClassName="bg-gradient-to-t from-forest-deep/70 via-forest-deep/20 to-bark/25"
      />

      {/* floating decorative daisies */}
      <Daisy className="anim-drift pointer-events-none absolute left-[8%] top-[22%] h-16 w-16 opacity-90 sm:h-24 sm:w-24" />
      <Daisy className="anim-sway pointer-events-none absolute right-[12%] top-[16%] hidden h-20 w-20 opacity-80 sm:block" />
      <Daisy className="anim-drift pointer-events-none absolute right-[26%] bottom-[34%] hidden h-12 w-12 opacity-70 lg:block" />

      {/* content */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-16 pt-32 sm:px-8 sm:pb-24">
        <div className="grid items-end gap-10 lg:grid-cols-[1.4fr_1fr]">
          {/* headline */}
          <div>
            <div
              style={anim(100, -10)}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-petal/40 bg-petal/15 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-petal backdrop-blur-sm"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Grown, not manufactured
            </div>

            <h1
              style={anim(220)}
              className="font-display text-[clamp(2.75rem,8vw,6rem)] font-medium leading-[0.95] text-petal"
            >
              Fragrance,
              <br />
              <span className="italic text-pollen">straight from</span>
              <br />
              the wild meadow.
            </h1>

            <div
              style={anim(360)}
              className="mt-5 flex items-center gap-3 text-petal/80"
            >
              <Sprig className="h-4 w-16 text-pollen" />
              <p className="max-w-md text-base sm:text-lg">
                Botanical perfumes distilled from real daisy fields — slow,
                small-batch and alive on the skin.
              </p>
            </div>

            <div
              style={anim(500)}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#scents"
                onClick={(e) => {
                  e.preventDefault()
                  document
                    .querySelector("#scents")
                    ?.scrollIntoView({ behavior: "smooth" })
                }}
                className="group inline-flex items-center gap-2 rounded-full bg-pollen px-7 py-3.5 text-base font-semibold text-bark shadow-bloom transition-transform hover:-translate-y-0.5 cursor-pointer"
              >
                Find your scent
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#field"
                onClick={(e) => {
                  e.preventDefault()
                  document
                    .querySelector("#field")
                    ?.scrollIntoView({ behavior: "smooth" })
                }}
                className="inline-flex items-center gap-2 rounded-full border border-petal/50 bg-petal/10 px-7 py-3.5 text-base font-semibold text-petal backdrop-blur-sm transition-colors hover:bg-petal/20 cursor-pointer"
              >
                See the field
              </a>
            </div>
          </div>

          {/* floating product card — organic blob */}
          <div style={anim(640, 36)} className="justify-self-center lg:justify-self-end">
            <div className="anim-sway relative w-[18rem] max-w-full">
              <div className="blob anim-morph absolute inset-0 -z-10 bg-petal/85 backdrop-blur-md leaf-shadow" />
              <div className="relative flex flex-col items-center px-7 py-9 text-center">
                <div className="relative">
                  <Daisy className="anim-spin-slow absolute -right-4 -top-4 h-10 w-10" />
                  <img
                    src={HERO_PRODUCT.image}
                    alt={HERO_PRODUCT.name}
                    loading="eager"
                    className="anim-breathe h-56 w-auto object-contain drop-shadow-[0_18px_30px_rgba(31,61,38,0.35)]"
                  />
                </div>
                <p className="mt-5 text-xs font-semibold uppercase tracking-[0.25em] text-moss">
                  This season
                </p>
                <h3 className="mt-1 font-display text-2xl font-semibold text-forest-deep">
                  {HERO_PRODUCT.name}
                </h3>
                <p className="text-sm text-bark/60">{HERO_PRODUCT.size}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* organic bottom curve into the page */}
      <svg
        className="relative z-10 block w-full"
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0,60 C240,90 480,20 720,40 C960,60 1200,95 1440,55 L1440,90 L0,90 Z"
          fill="#f4f1e4"
        />
      </svg>
    </section>
  )
}
