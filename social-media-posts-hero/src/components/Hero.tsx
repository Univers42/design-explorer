import { Heart, MessageCircle, Star, Camera } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  ScribbleUnderline,
  CircleScribble,
  CurvyArrow,
  Sparkle,
  StarDoodle,
  Tape,
  Tack,
  Squiggle,
} from "@/components/Doodles"

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden px-4 pb-20 pt-28 sm:px-6 sm:pt-32"
    >
      {/* floating background doodles */}
      <Sparkle className="doodle-float absolute left-[6%] top-28 size-9 text-primary/70" />
      <StarDoodle className="doodle-float absolute right-[8%] top-40 size-11 text-accent/60" />
      <Squiggle className="absolute left-1/2 top-24 hidden w-40 -translate-x-1/2 text-kraft/70 lg:block" />

      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        {/* ---- Left: copy ---- */}
        <div className="relative">
          <span className="wobble-pill ink-border ink-shadow-sm sketch-in inline-flex items-center gap-2 bg-card px-4 py-1.5 font-body text-base text-ink">
            <span className="inline-block size-2.5 rounded-full bg-primary" />
            Hand-drawn social, on autopilot
          </span>

          <h1 className="font-hand mt-5 text-5xl font-bold leading-[1.04] tracking-tight text-ink sm:text-6xl lg:text-7xl">
            <span className="sketch-in block">Sketch one idea.</span>
            <span
              className="sketch-in relative mt-1 inline-block"
              style={{ animationDelay: "0.12s" }}
            >
              <span className="relative z-10">Ship a whole</span>
              <CircleScribble className="absolute -inset-x-4 -inset-y-3 z-0 h-[150%] w-[118%] text-primary/70" />
            </span>
            <span
              className="sketch-in mt-1 block text-primary"
              style={{ animationDelay: "0.24s" }}
            >
              week of posts.
            </span>
          </h1>

          <p
            className="sketch-in mt-6 max-w-md font-body text-xl leading-relaxed text-ink-soft"
            style={{ animationDelay: "0.34s" }}
          >
            Scribblepost turns a single messy thought into a week of charming,
            <span className="marker-hl"> hand-drawn </span>
            posts — captions, doodles and a schedule. You hold the pencil; it
            does the busywork.
          </p>

          <div
            className="sketch-in mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center"
            style={{ animationDelay: "0.42s" }}
          >
            <Button asChild size="lg">
              <a href="#start">Start scribbling — free</a>
            </Button>
            <div className="relative">
              <Button asChild variant="outline" size="lg">
                <a href="#showcase">See the gallery</a>
              </Button>
              <CurvyArrow className="absolute -right-16 top-1 hidden size-16 -scale-x-100 text-accent/70 sm:block" />
            </div>
          </div>

          <div
            className="sketch-in mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 font-body text-ink-soft"
            style={{ animationDelay: "0.5s" }}
          >
            <div className="flex items-center gap-1.5">
              <span className="flex -space-x-2">
                {["var(--peach)", "var(--mint)", "var(--sky)", "var(--lilac)"].map(
                  (c, i) => (
                    <span
                      key={i}
                      className="ink-border grid size-8 place-items-center rounded-full text-sm"
                      style={{ background: c }}
                    >
                      {["🦊", "🌿", "☕", "✨"][i]}
                    </span>
                  )
                )}
              </span>
              <span className="text-lg">12,000+ makers drawing daily</span>
            </div>
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-5 fill-primary text-primary" />
              ))}
              <span className="ml-1 text-lg">4.9 / 5</span>
            </div>
          </div>
        </div>

        {/* ---- Right: showpiece — sketch frame with the video post + sticky-note posts ---- */}
        <div className="relative mx-auto w-full max-w-md">
          {/* the corkboard backing */}
          <div className="wobble-3 ink-border-3 ink-shadow-lg relative bg-paper-2 p-4 rot-r">
            {/* VIDEO post card (spec: same-origin mp4, scaleX flip, gradient overlay) */}
            <div className="wobble-2 ink-border-3 relative overflow-hidden bg-ink">
              <video
                className="h-72 w-full object-cover"
                style={{ transform: "scaleX(-1)" }}
                autoPlay
                loop
                muted
                playsInline
                poster=""
              >
                <source src="/hero.mp4" type="video/mp4" />
              </video>
              {/* gradient overlay */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
              {/* drawn social chrome on top */}
              <div className="absolute inset-x-0 top-0 flex items-center justify-between p-3">
                <span className="wobble-pill ink-border flex items-center gap-1.5 bg-paper/95 px-2.5 py-1 font-body text-sm text-ink">
                  <Camera className="size-4 text-primary" /> @maple.studio
                </span>
                <span className="wobble-pill bg-primary px-2 py-0.5 font-hand text-xs font-bold text-primary-foreground ink-border">
                  AI draft
                </span>
              </div>
              <div className="absolute inset-x-0 bottom-0 p-3.5">
                <p className="font-marker text-2xl leading-tight text-white">
                  New drop, made the slow way 🍁
                </p>
                <div className="mt-2 flex items-center gap-4 font-body text-white/90">
                  <span className="flex items-center gap-1.5">
                    <Heart className="size-4 fill-primary text-primary" /> 1.2k
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MessageCircle className="size-4" /> 96
                  </span>
                </div>
              </div>
            </div>

            <p className="mt-3 px-1 text-center font-marker text-xl text-ink-soft">
              ...generated from one line of text.
            </p>

            <Tape className="absolute -left-3 -top-4 rot-l2" />
          </div>

          {/* sticky-note post peeking out, bottom-left */}
          <div className="wobble ink-border ink-shadow absolute -bottom-8 -left-6 w-44 bg-postit p-3 rot-l doodle-float">
            <Tack className="absolute -top-3 left-1/2 size-7 -translate-x-1/2" />
            <p className="font-body text-base leading-snug text-ink">
              "POV: your latte art finally worked ☕✨"
            </p>
            <div className="mt-2 flex items-center gap-1 font-body text-sm text-ink-soft">
              <Heart className="size-3.5 fill-primary text-primary" /> 23.4k
            </div>
          </div>

          {/* mini tweet card peeking, top-right */}
          <div className="wobble-2 ink-border ink-shadow-sm absolute -right-5 -top-6 w-40 bg-sky p-3 rot-r">
            <p className="font-body text-sm leading-snug text-ink">
              Shipped a week of posts in 4 minutes. Wrote one sentence 😅
            </p>
          </div>

          <ScribbleUnderline className="absolute -bottom-12 right-2 hidden h-6 w-40 text-accent/70 sm:block" />
        </div>
      </div>

      {/* marquee logo / tag strip */}
      <div className="mx-auto mt-20 max-w-6xl overflow-hidden">
        <div className="ink-dashed wobble-pill flex items-center gap-3 bg-card/60 px-4 py-3">
          <span className="shrink-0 font-hand text-lg font-bold text-ink-soft">
            Drawn for
          </span>
          <div className="relative flex-1 overflow-hidden">
            <div className="marquee flex w-max gap-8 font-marker text-2xl text-ink-soft">
              {[...TAGS, ...TAGS].map((t, i) => (
                <span key={i} className="whitespace-nowrap">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const TAGS = [
  "indie makers",
  "★",
  "café owners",
  "✎",
  "plant shops",
  "♥",
  "ceramicists",
  "✶",
  "bakeries",
  "✱",
  "illustrators",
  "✸",
]
