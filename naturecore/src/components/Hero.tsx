import { ArrowRight, Play } from "lucide-react"
import { Button } from "@/components/ui/button"
import { BoomerangVideoBg } from "@/components/BoomerangVideoBg"
import { StaggeredFade } from "@/components/StaggeredFade"
import { FadeDown } from "@/components/FadeDown"

export function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-dvh w-full overflow-hidden bg-[#0b1f17]"
    >
      <BoomerangVideoBg />
      {/* Legibility scrim (also covers the brief capture pass / video fallback) */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/45" />

      <div className="relative z-10 mx-auto flex min-h-dvh max-w-6xl flex-col justify-end px-5 pb-16 pt-28 md:pb-24">
        <FadeDown delay={0.1}>
          <span className="liquid-glass inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium text-white">
            <span className="size-1.5 rounded-full bg-[var(--gold)]" />
            Now switching homes in 12 countries
          </span>
        </FadeDown>

        <StaggeredFade
          text="Clean energy, made simple."
          className="mt-5 max-w-3xl text-left text-4xl tracking-tight-custom text-white sm:text-6xl md:text-7xl md:leading-[1.04]"
        />

        <FadeDown delay={0.3}>
          <p className="mt-5 max-w-xl text-base text-white/80 md:text-lg">
            Naturecore designs, installs and optimises your solar-plus-storage
            system — and shows the savings before you ever commit.
          </p>
        </FadeDown>

        <FadeDown delay={0.45}>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="cursor-pointer rounded-full px-7"
            >
              <a href="#start">
                Get your free design
                <ArrowRight />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="cursor-pointer rounded-full border-white/40 bg-white/10 px-7 text-white hover:bg-white/20 hover:text-white"
            >
              <a href="#how">
                <Play />
                See how it works
              </a>
            </Button>
          </div>
        </FadeDown>
      </div>
    </section>
  )
}
