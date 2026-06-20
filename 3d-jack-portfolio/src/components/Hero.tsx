import { ArrowUpRight } from "lucide-react"
import { FadeInNow } from "./FadeIn"
import { Magnet } from "./Magnet"
import { ProductViewer3D } from "./ProductViewer3D"

function scrollTo(href: string) {
  document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" })
}

function ContactButton() {
  return (
    <button
      type="button"
      onClick={() => scrollTo("#contact")}
      className="group flex cursor-pointer items-center gap-2 rounded-full border border-line-strong bg-panel px-5 py-2.5 text-sm font-medium uppercase tracking-wider text-ink shadow-float transition-all duration-200 hover:border-silver-hi/60 hover:bg-panel-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-silver-hi md:text-base"
    >
      Let&apos;s talk
      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </button>
  )
}

export function Hero() {
  return (
    <section
      id="top"
      className="product-stage relative flex min-h-screen flex-col overflow-x-clip pt-24 md:pt-28"
    >
      {/* faint grain overlay */}
      <div className="grain pointer-events-none absolute inset-0 opacity-[0.06]" />

      <div className="relative mx-auto flex w-full max-w-[1400px] flex-1 flex-col px-6 md:px-10">
        {/* Massive gradient heading */}
        <div className="mt-6 overflow-hidden sm:mt-4 md:-mt-2">
          <FadeInNow delay={0.15} y={40}>
            <h1 className="silver-text w-full whitespace-nowrap text-center font-black uppercase leading-none tracking-tight text-[14vw] sm:text-[15vw] md:text-[13vw] lg:text-[12vw]">
              Hi, i&apos;m jack
            </h1>
          </FadeInNow>
        </div>

        {/* Centerpiece: interactive 3D Product Preview */}
        <div className="relative mt-2 flex flex-1 items-center justify-center">
          {/* mouse-following magnetic 3D viewer */}
          <div className="relative z-10 w-full max-w-[420px] sm:max-w-[460px] md:max-w-[500px]">
            <FadeInNow delay={0.5} y={30}>
              <Magnet
                padding={120}
                strength={6}
                activeTransition="transform 0.3s ease-out"
                inactiveTransition="transform 0.6s ease-in-out"
                className="w-full"
              >
                <ProductViewer3D />
              </Magnet>
            </FadeInNow>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex items-end justify-between gap-4 pb-7 pt-6 sm:pb-8 md:pb-10">
          <FadeInNow delay={0.35} y={20}>
            <p
              className="max-w-[160px] font-light uppercase leading-snug tracking-wide text-ink sm:max-w-[220px] md:max-w-[260px]"
              style={{ fontSize: "clamp(0.75rem, 1.4vw, 1.5rem)" }}
            >
              a 3d creator driven by crafting striking and unforgettable projects
            </p>
          </FadeInNow>
          <FadeInNow delay={0.5} y={20}>
            <ContactButton />
          </FadeInNow>
        </div>
      </div>
    </section>
  )
}
