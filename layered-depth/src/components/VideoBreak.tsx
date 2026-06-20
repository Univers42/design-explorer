import { Reveal } from "@/components/Reveal"
import { VideoBg } from "@/components/VideoBg"

export function VideoBreak() {
  return (
    <section className="relative flex min-h-[80svh] items-center overflow-hidden border-t border-white/10">
      <VideoBg src="/section2-bg.mp4" aura="deep" />
      <div className="absolute inset-0 z-[1] bg-[#0e0c0a]/65" />
      <div className="absolute inset-0 z-[1] bg-gradient-to-r from-[#0e0c0a] via-[#0e0c0a]/40 to-transparent" />
      <div className="grain absolute inset-0 z-[1]" />

      <div className="relative z-[2] mx-auto w-full max-w-7xl px-5 sm:px-8">
        <Reveal>
          <p className="mb-6 flex items-center gap-3 text-xs tracking-[0.4em] text-brass uppercase">
            <span className="h-px w-10 bg-brass/60" />
            On Site
          </p>
          <blockquote className="max-w-3xl font-display text-[clamp(1.8rem,4.2vw,3.4rem)] leading-[1.1] text-balance text-bone">
            “The first time light falls through a finished opening, you know
            whether the whole drawing was true.”
          </blockquote>
          <p className="mt-6 text-sm tracking-wide text-bone/55">
            — From the Qelora studio notes, Vespera Chapel, 2022
          </p>
        </Reveal>
      </div>
    </section>
  )
}
