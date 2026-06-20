import { useRef, useState } from "react"
import { ArrowRight, ArrowDownRight } from "lucide-react"
import { HERO_STATS } from "@/data"
import { cn } from "@/lib/utils"

// The hero is the showpiece of the system: a strict 12-column ruled module.
// The brief's fullscreen video is reframed with Swiss restraint — it lives in
// a single contained grid cell with a hairline frame and a mono caption, while
// an animated CSS-gradient fallback fills it until the video reports 'playing'.
export function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-line pt-16"
    >
      {/* faint ruled-paper texture behind the whole hero */}
      <div className="ruled pointer-events-none absolute inset-0 opacity-40" aria-hidden />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* top meta rule */}
        <div className="flex items-center justify-between border-b border-line py-3">
          <span className="swiss-label text-ink-mute">
            Independent Brand Studio
          </span>
          <span className="swiss-label hidden text-ink-mute sm:inline">
            Est. 2021 — Zürich / Remote
          </span>
          <span className="swiss-label text-accent">Booking 2026</span>
        </div>

        {/* main 12-col module */}
        <div className="grid grid-cols-1 gap-x-6 gap-y-10 py-10 lg:grid-cols-12 lg:py-16">
          {/* Left: headline block, cols 1–7 */}
          <div className="lg:col-span-7 lg:pr-8">
            <div className="mb-7 flex items-center gap-3">
              <span className="swiss-index text-sm text-accent">[01]</span>
              <span className="rule-soft h-px flex-1" />
              <span className="swiss-label text-ink-mute">Brand / Strategy / Motion</span>
            </div>

            <h1 className="swiss-display text-[clamp(3.25rem,11vw,8.5rem)] text-ink">
              Building
              <br />
              brands that
              <br />
              <span className="text-accent">resonate.</span>
            </h1>

            <p className="mt-8 max-w-md text-lg leading-relaxed text-ink-soft">
              Brandly is an independent studio composing identities on a Swiss
              grid — thoughtful design that captivates, empowers, and creates
              lasting impact.
            </p>

            {/* CTA row with the system's single offset-block */}
            <div className="mt-10 flex flex-wrap items-center gap-5">
              <a
                href="#contact"
                className="ink-offset group flex h-14 items-center gap-4 border border-ink bg-ink pl-7 pr-2 text-paper transition-all duration-200 ease-[cubic-bezier(0.2,0.8,0.2,1)] hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none"
              >
                <span className="font-mono text-[0.72rem] font-semibold uppercase tracking-[0.18em]">
                  Start today
                </span>
                <span className="flex size-10 items-center justify-center bg-accent">
                  <ArrowRight className="size-4 text-accent-ink transition-transform group-hover:translate-x-0.5" />
                </span>
              </a>
              <a
                href="#work"
                className="swiss-label flex items-center gap-2 text-ink transition-colors hover:text-accent"
              >
                View the work
                <ArrowDownRight className="size-4" />
              </a>
            </div>
          </div>

          {/* Right: video module + counter, cols 8–12 */}
          <div className="lg:col-span-5">
            <figure className="relative border border-line bg-ink">
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                {/* animated CSS fallback — visible until the video plays */}
                <div
                  className={cn(
                    "absolute inset-0 transition-opacity duration-700",
                    playing ? "opacity-0" : "opacity-100"
                  )}
                  aria-hidden
                >
                  <div className="hero-fallback absolute inset-0" />
                  <div className="ruled absolute inset-0 opacity-20" />
                </div>

                <video
                  ref={videoRef}
                  className={cn(
                    "absolute inset-0 h-full w-full object-cover transition-opacity duration-700",
                    playing ? "opacity-100" : "opacity-0"
                  )}
                  src="/hero.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                  onPlaying={() => setPlaying(true)}
                />

                {/* mono caption tag over the frame */}
                <figcaption className="absolute bottom-0 left-0 right-0 flex items-center justify-between border-t border-paper/20 bg-ink/70 px-4 py-2 backdrop-blur-sm">
                  <span className="swiss-label text-paper">Showreel / 2026</span>
                  <span className="flex items-center gap-2">
                    <span className="size-1.5 animate-pulse bg-accent" />
                    <span className="swiss-label text-paper">Live</span>
                  </span>
                </figcaption>
              </div>
            </figure>

            {/* right-aligned counter, very Swiss */}
            <div className="mt-6 text-right">
              <p className="swiss-display text-5xl text-ink">50+</p>
              <p className="swiss-label mt-1 text-ink-mute">Brands launched</p>
            </div>
          </div>
        </div>

        {/* bottom stat ledger — 3 cells divided by hairlines */}
        <dl className="grid grid-cols-3 border-t border-line">
          {HERO_STATS.map((s, i) => (
            <div
              key={s.label}
              className={cn(
                "py-7",
                i > 0 && "border-l border-line pl-5 sm:pl-8"
              )}
            >
              <dt className="swiss-display text-4xl text-ink sm:text-5xl">
                {s.value}
              </dt>
              <dd className="swiss-label mt-2 text-ink-mute">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* scoped animated fallback gradient (CSS-only, no external asset) */}
      <style>{`
        .hero-fallback {
          background:
            repeating-linear-gradient(
              45deg,
              #0a0a0a 0px,
              #0a0a0a 22px,
              #141414 22px,
              #141414 44px
            );
          background-size: 200% 200%;
          animation: heroPan 14s linear infinite;
        }
        .hero-fallback::after {
          content: "";
          position: absolute;
          inset: 0;
          background: radial-gradient(
            120% 90% at 30% 20%,
            rgba(232, 68, 42, 0.55),
            transparent 60%
          );
          mix-blend-mode: screen;
          animation: heroGlow 9s ease-in-out infinite alternate;
        }
        @keyframes heroPan {
          from { background-position: 0% 0%; }
          to { background-position: 100% 100%; }
        }
        @keyframes heroGlow {
          from { transform: translate(0, 0) scale(1); opacity: 0.7; }
          to { transform: translate(8%, 6%) scale(1.15); opacity: 1; }
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-fallback, .hero-fallback::after { animation: none; }
        }
      `}</style>
    </section>
  )
}
