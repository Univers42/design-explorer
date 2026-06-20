import { ArrowRight, Leaf, MapPin, Play } from "lucide-react"
import { HeroVideoBg } from "@/components/HeroVideoBg"
import { StaggeredFade } from "@/components/StaggeredFade"
import { FadeDown } from "@/components/FadeDown"

export function Hero() {
  return (
    <section
      id="home"
      className="grain relative flex min-h-[100svh] flex-col overflow-hidden bg-cream"
    >
      {/* Full-bleed earth-tone video background with gradient fallback */}
      <HeroVideoBg className="z-0" />
      {/* Warm scrim so cream text/UI stays legible over the footage */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[2] bg-gradient-to-b from-cream/55 via-cream/15 to-cream/70"
      />

      {/* Hero content */}
      <div className="relative z-10 flex flex-1 flex-col items-center px-4 pb-28 pt-28 md:px-8 md:pt-32">
        {/* Badge pill */}
        <FadeDown delay={0.1}>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-bark/20 bg-cream/70 px-4 py-1.5 text-xs backdrop-blur-sm md:text-sm">
            <span aria-hidden>&#9728;&#65039;</span>
            <span aria-hidden className="text-muted-foreground">&#8594;</span>
            <span aria-hidden>&#127757;</span>
            <span className="font-medium text-bark">
              <span className="hidden sm:inline">Delivering power innovate</span>
              <span className="sm:hidden">Power innovate</span>
            </span>
            <span aria-hidden className="text-muted-foreground">&#8594;</span>
            <span aria-hidden>&#127793;</span>
          </div>
        </FadeDown>

        {/* Heading */}
        <StaggeredFade
          text="Renewable Power For Tomorrow, Infinite Clean Solutions"
          className="mb-4 max-w-5xl text-center md:mb-5"
          style={{ color: "#31463B" }}
        />

        {/* Subheading */}
        <FadeDown delay={0.5}>
          <p className="mb-7 max-w-3xl text-center text-sm text-muted-foreground md:mb-8 md:text-base lg:text-lg">
            Sustainable energy platform. Engineering, deploying, and servicing
            solar arrays and EV charging for homes, businesses, and large-scale
            operations worldwide.
          </p>
        </FadeDown>

        {/* CTA buttons */}
        <FadeDown delay={0.7}>
          <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
            <a
              href="#pricing"
              className="group inline-flex items-center justify-between gap-3 rounded-full bg-gradient-to-r from-[#3C684D] to-[#4A7144] py-1.5 pl-5 pr-1.5 text-sm font-medium text-cream shadow-leaf transition-transform hover:-translate-y-0.5 cursor-pointer"
            >
              <span className="inline-flex items-center gap-2">
                <Leaf className="h-4 w-4" />
                Explore Options
              </span>
              <span
                className="grid h-7 w-7 place-items-center rounded-full text-cream transition-transform group-hover:scale-110 md:h-8 md:w-8"
                style={{
                  background:
                    "linear-gradient(59deg, #567A5E 0%, #78A873 100%)",
                }}
              >
                <Play className="h-3.5 w-3.5 fill-current" />
              </span>
            </a>

            <a
              href="#contact"
              className="group inline-flex items-center justify-between gap-3 rounded-full border border-border bg-card py-1.5 pl-5 pr-1.5 text-sm font-medium text-foreground shadow-soft transition-transform hover:-translate-y-0.5 cursor-pointer"
            >
              <span>Start Network</span>
              <span
                className="grid h-7 w-7 place-items-center rounded-full text-bark transition-transform group-hover:translate-x-0.5 md:h-8 md:w-8"
                style={{
                  background:
                    "linear-gradient(59deg, #EEEEEE 0%, #CBCBCB 100%)",
                }}
              >
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </a>
          </div>
        </FadeDown>
      </div>

      {/* Bottom-left: location card */}
      <div className="absolute bottom-10 left-8 z-10 hidden md:block">
        <div className="grid h-10 w-10 place-items-center rounded-leaf bg-card shadow-soft">
          <MapPin className="h-5 w-5 text-[#4A7C5A]" />
        </div>
        <p className="mt-2 text-sm font-medium text-bark">4521 Sunvalley,</p>
        <p className="text-sm text-muted-foreground">Rd7, USA</p>
      </div>

      {/* Bottom-center: liquid-glass play button */}
      <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 items-center gap-3">
        <button
          type="button"
          aria-label="Play clean power system film"
          className="liquid-glass grid h-9 w-9 place-items-center rounded-full text-cream cursor-pointer md:h-10 md:w-10"
        >
          <Play className="h-4 w-4 fill-current" />
        </button>
        <span className="text-xs font-medium text-bark drop-shadow md:text-sm">
          Clean Power System
        </span>
      </div>

      {/* Bottom-right: overlapping avatars */}
      <div className="absolute bottom-16 right-8 z-10 hidden lg:flex lg:flex-col lg:items-end">
        <div className="flex -space-x-3">
          {["#C4724F", "#6F7A45", "#CF9B4E"].map((c, i) => (
            <span
              key={i}
              className="grid h-10 w-10 place-items-center rounded-full border-2 border-cream font-serif text-sm font-semibold text-cream shadow-soft"
              style={{ background: c, zIndex: i }}
            >
              {["A", "M", "K"][i]}
            </span>
          ))}
        </div>
        <p className="mt-2 text-xs font-medium text-bark">
          12k+ homes powered
        </p>
      </div>
    </section>
  )
}
