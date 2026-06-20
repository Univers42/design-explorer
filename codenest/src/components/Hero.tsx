import { ArrowRight, Play, Star, Zap } from "lucide-react"
import { HlsVideoBg } from "@/components/HlsVideoBg"
import { Button } from "@/components/ui/button"

const HLS_SRC =
  "https://stream.mux.com/tLkHO1qZoaaQOUeVWo8hEBeGQfySP02EPS02BmnNFyXys.m3u8"

export function Hero() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="top" className="relative overflow-hidden px-3 pt-28 pb-16 sm:px-5 sm:pt-32 lg:pb-24">
      {/* decorative vertical grid lines (desktop) */}
      <div className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden>
        <div className="absolute inset-y-0 left-1/4 w-px bg-ink/15" />
        <div className="absolute inset-y-0 left-1/2 w-px bg-ink/15" />
        <div className="absolute inset-y-0 left-3/4 w-px bg-ink/15" />
      </div>

      <div className="relative mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        {/* ---- Left: copy ---- */}
        <div className="relative">
          <span className="nb-tag nb-rot-1">
            <Zap className="size-3.5" /> Career-ready curriculum
          </span>

          <h1 className="mt-6 font-display text-[2.6rem] leading-[0.9] font-black uppercase tracking-tight sm:text-6xl lg:text-7xl">
            Launch your
            <br />
            coding
            <br />
            <span className="relative inline-block">
              <span className="relative z-10">career</span>
              {/* signal-yellow underline slab */}
              <span
                className="absolute -bottom-1 left-0 -z-0 h-4 w-full bg-yellow sm:h-6"
                aria-hidden
              />
            </span>
            <span className="text-pink">.</span>
          </h1>

          <p className="mt-6 max-w-lg font-grotesk text-base leading-relaxed text-ink/80 sm:text-lg">
            Master in-demand coding skills with project-based tracks taught by
            industry professionals. Build, ship and get hired — all from your
            browser.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button size="lg" variant="default" onClick={() => go("#pricing")}>
              Get started <ArrowRight className="size-5" strokeWidth={2.6} />
            </Button>
            <Button size="lg" variant="outline" onClick={() => go("#projects")}>
              <Play className="size-4 fill-ink" /> Watch demo
            </Button>
          </div>

          {/* social-proof stat stickers */}
          <div className="mt-10 flex flex-wrap gap-3">
            <Stat value="120k+" label="Learners" className="bg-cyan nb-rot-2" />
            <Stat value="4.9" label="Avg rating" className="bg-pink" icon />
            <Stat value="300+" label="Lessons" className="bg-lime nb-rot-3" />
          </div>
        </div>

        {/* ---- Right: brutalist video window ---- */}
        <div className="relative">
          {/* floating "Industry" sticker card */}
          <div className="absolute -top-5 -left-3 z-20 max-w-[15rem] border-[3px] border-ink bg-paper p-3 shadow-[6px_6px_0_0_var(--color-ink)] nb-rot-1 sm:-left-6">
            <span className="font-mono text-[0.65rem] font-bold uppercase tracking-widest text-ink/60">
              [ 2025 ]
            </span>
            <p className="mt-1 font-display text-lg leading-tight font-black uppercase">
              Taught by industry pros
            </p>
            <p className="mt-1 font-mono text-[0.7rem] text-ink/70">
              Engineers shipping at real product companies.
            </p>
          </div>

          {/* the video, framed hard */}
          <div className="relative aspect-[4/5] w-full border-[4px] border-ink bg-ink shadow-[12px_12px_0_0_var(--color-ink)] sm:aspect-[4/3] lg:aspect-[4/5]">
            <HlsVideoBg src={HLS_SRC} />
            {/* readability scrim — keep it flat, brutalist */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />

            {/* window chrome top bar */}
            <div className="absolute inset-x-0 top-0 z-10 flex items-center gap-2 border-b-[3px] border-ink bg-yellow px-3 py-2">
              <span className="size-3 border-2 border-ink bg-pink" />
              <span className="size-3 border-2 border-ink bg-cyan" />
              <span className="size-3 border-2 border-ink bg-lime" />
              <span className="ml-2 font-mono text-[0.7rem] font-bold uppercase tracking-widest text-ink">
                ~/codenest/live-class.mov
              </span>
            </div>

            {/* corner code badge */}
            <div className="absolute bottom-3 left-3 z-10 border-[3px] border-ink bg-paper px-3 py-2 font-mono text-xs shadow-[4px_4px_0_0_var(--color-ink)]">
              <span className="text-ink/55">$</span>{" "}
              <span className="font-bold">npm run ship</span>
              <span className="nb-cursor">_</span>
            </div>
          </div>

          {/* little XP sticker bottom-right */}
          <div className="absolute -right-2 -bottom-5 z-20 border-[3px] border-ink bg-violet px-3 py-2 text-paper shadow-[6px_6px_0_0_var(--color-ink)] nb-wobble sm:-right-5">
            <span className="font-display text-sm font-black uppercase">
              +250 XP
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

function Stat({
  value,
  label,
  className = "",
  icon = false,
}: {
  value: string
  label: string
  className?: string
  icon?: boolean
}) {
  return (
    <div
      className={`border-[3px] border-ink px-4 py-2 shadow-[4px_4px_0_0_var(--color-ink)] ${className}`}
    >
      <div className="flex items-center gap-1 font-display text-xl font-black">
        {icon && <Star className="size-4 fill-ink" />}
        {value}
      </div>
      <div className="font-mono text-[0.65rem] font-bold uppercase tracking-widest text-ink/70">
        {label}
      </div>
    </div>
  )
}
