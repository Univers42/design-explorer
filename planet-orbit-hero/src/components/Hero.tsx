import { ChevronRight, ArrowRight, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { VideoBackdrop } from "@/components/VideoBackdrop"
import { PlanetOrbit } from "@/components/PlanetOrbit"
import { BRANDS, STATS } from "@/data"

const VIDEO_SRC = "/orbit-bg.mp4"

export function Hero() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="top" className="relative isolate overflow-hidden">
      <VideoBackdrop src={VIDEO_SRC} />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 pt-36 pb-24 sm:pt-44 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6 lg:pt-48 lg:pb-32">
        {/* Copy */}
        <div className="text-center lg:text-left">
          <a
            href="#mission"
            onClick={(e) => {
              e.preventDefault()
              go("#mission")
            }}
            className="liquid-glass mx-auto inline-flex items-center gap-2 rounded-full py-1.5 pl-2 pr-1.5 text-sm lg:mx-0"
          >
            <span className="flex items-center gap-1.5 rounded-full bg-white/5 px-2.5 py-0.5 text-foreground/90">
              <Sparkles className="size-3.5 text-accent-3" />
              Orbit OS 4.0 is live
            </span>
            <span className="flex items-center gap-0.5 rounded-full px-2 py-0.5 text-foreground/70">
              Explore <ChevronRight className="size-3.5" />
            </span>
          </a>

          <h1 className="mt-7 text-balance text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
            <span className="text-cinema">Command your</span>
            <br />
            <span className="text-accent-glow">constellation</span>{" "}
            <span className="text-cinema">from one screen</span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground lg:mx-0">
            Planet Orbit is the cinematic mission-control platform for satellite
            fleets. Track telemetry, plan autonomous maneuvers, and keep every
            spacecraft in perfect orbit — in real time.
          </p>

          <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row lg:justify-start">
            <Button size="lg" onClick={() => go("#pricing")} className="group">
              Launch your mission
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Button>
            <Button variant="glass" size="lg" onClick={() => go("#telemetry")}>
              See live telemetry
            </Button>
          </div>

          {/* Stats strip */}
          <dl className="mx-auto mt-12 grid max-w-xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border sm:grid-cols-4 lg:mx-0">
            {STATS.map((s) => (
              <div key={s.label} className="bg-white/[0.025] px-4 py-4 text-center sm:text-left">
                <dt className="text-2xl font-semibold tracking-tight text-foreground">
                  {s.value}
                </dt>
                <dd className="mt-1 text-xs text-muted-foreground">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Planet showpiece */}
        <div className="relative flex items-center justify-center">
          <PlanetOrbit className="animate-blob-slow" />
        </div>
      </div>

      {/* Social proof marquee */}
      <div className="relative border-t border-border bg-black/30 py-6 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-5 sm:flex-row sm:gap-8">
          <span className="shrink-0 text-sm text-muted-foreground">
            Trusted by mission teams worldwide
          </span>
          <div className="relative w-full overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
            <div className="flex w-max animate-marquee items-center gap-10">
              {[...BRANDS, ...BRANDS].map((b, i) => (
                <span
                  key={i}
                  className="flex shrink-0 items-center gap-2.5 text-base font-semibold text-foreground/70"
                >
                  <span className="liquid-glass grid size-7 place-items-center rounded-lg text-xs text-foreground/90">
                    {b[0]}
                  </span>
                  {b}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
