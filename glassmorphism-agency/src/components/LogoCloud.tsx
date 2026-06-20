import { InfiniteSlider } from "@/components/ui/infinite-slider"
import { logos } from "@/data"

export function LogoCloud() {
  return (
    <section className="relative z-20 border-t border-white/5 bg-black/20 backdrop-blur-sm">
      <div className="mx-auto max-w-6xl px-5 py-8">
        <div className="flex flex-col items-center gap-6 md:flex-row md:gap-10">
          <p className="shrink-0 text-center text-sm font-medium text-white/55 md:text-left">
            Powering the
            <br className="hidden md:block" /> best teams
          </p>

          <div
            aria-hidden
            className="hidden h-12 w-px shrink-0 bg-white/10 md:block"
          />

          <div className="w-full min-w-0">
            <InfiniteSlider duration={26} gap={72}>
              {logos.map((logo) => (
                <img
                  key={logo.name}
                  src={logo.src}
                  alt={logo.name}
                  loading="lazy"
                  className="h-5 w-auto shrink-0 opacity-70 brightness-0 invert transition-opacity hover:opacity-100 md:h-6"
                />
              ))}
            </InfiniteSlider>
          </div>
        </div>
      </div>
    </section>
  )
}
