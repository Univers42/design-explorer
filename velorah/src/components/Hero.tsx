import { ArrowUpRight } from "lucide-react"
import { VideoBg } from "./VideoBg"

export function Hero() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pb-32 pt-36 text-center"
    >
      <VideoBg src="/aurora-hero.mp4" />

      <div className="relative z-10 flex flex-col items-center">
        <div className="animate-fade-rise liquid-glass glass-pill mb-8 flex items-center gap-2 px-4 py-2 text-xs tracking-wide text-muted-foreground">
          <span className="aurora-text font-medium">Aurora Studio</span>
          <span className="opacity-40">·</span>
          <span>Creative digital agency</span>
        </div>

        <h1
          className="animate-fade-rise max-w-5xl text-balance text-5xl font-normal leading-[0.95] tracking-[-0.03em] sm:text-7xl md:text-8xl"
          style={{ fontFamily: "'Instrument Serif', serif" }}
        >
          Where{" "}
          <em className="aurora-text not-italic">dreams</em> rise
          <br className="hidden sm:block" /> through{" "}
          <em className="aurora-text not-italic">the silence.</em>
        </h1>

        <p className="animate-fade-rise-delay mt-8 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          We&rsquo;re designing tools for deep thinkers, bold creators, and quiet
          rebels. Amid the chaos, we build digital spaces for sharp focus and
          inspired work.
        </p>

        <div className="animate-fade-rise-delay-2 mt-12 flex flex-col items-center gap-4 sm:flex-row">
          <a
            href="#reach"
            className="liquid-glass glass-pill group inline-flex cursor-pointer items-center gap-2 px-14 py-5 text-base text-foreground transition-transform hover:scale-[1.03]"
          >
            Begin Journey
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <a
            href="#studio"
            className="glass-pill inline-flex cursor-pointer items-center gap-2 px-8 py-5 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            See the work
          </a>
        </div>
      </div>

      {/* subtle scroll cue */}
      <div className="animate-fade-rise-delay-3 absolute bottom-8 left-1/2 z-10 -translate-x-1/2">
        <div className="flex h-10 w-6 items-start justify-center rounded-full border border-border p-1.5">
          <span className="aurora-ribbon h-2 w-1 rounded-full" />
        </div>
      </div>
    </section>
  )
}
