import { FilmVideo } from "@/components/FilmVideo"
import { useReveal } from "@/lib/useReveal"

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" })
}

const CLIPS = [
  {
    src: "/nexora-clip-1.mp4",
    caption: "where knowledge begins",
    date: "reel 02",
    rotate: "rotate-[-1.5deg]",
  },
  {
    src: "/nexora-clip-2.mp4",
    caption: "in real time",
    date: "reel 03",
    rotate: "rotate-[1.5deg]",
  },
  {
    src: "/nexora-hero.mp4",
    caption: "found in curiosity",
    date: "reel 01",
    rotate: "rotate-[-1deg]",
  },
]

export function Showcase() {
  const ref = useReveal<HTMLDivElement>()
  return (
    <section
      id="showcase"
      className="relative scroll-mt-24 overflow-hidden bg-film py-20 text-cream sm:py-28"
    >
      {/* leader strips */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-6 sprockets opacity-30" aria-hidden />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-6 sprockets opacity-30" aria-hidden />

      <div ref={ref} className="reveal mx-auto max-w-7xl px-5 sm:px-8">
        <header className="mb-12 max-w-2xl">
          <span className="font-type text-xs uppercase tracking-[0.3em] text-sepia">
            From the Darkroom
          </span>
          <h2 className="mt-3 font-display text-4xl leading-tight text-cream sm:text-5xl">
            Footage, developed by curiosity.
          </h2>
          <p className="mt-4 font-body text-cream/70">
            Real captures, colour-graded the analog way — sepia warmth, soft
            grain, a vignette at the edges. Hover a frame to bring it forward.
          </p>
        </header>

        <div className="grid gap-7 md:grid-cols-3">
          {CLIPS.map((c, i) => (
            <div
              key={i}
              className={`polaroid ${c.rotate} ${i === 1 ? "md:translate-y-8" : ""}`}
            >
              <FilmVideo
                src={c.src}
                className="scanlines aspect-[3/4] w-full rounded-sm"
              />
              <div className="mt-3 flex items-center justify-between">
                <span className="polaroid-caption text-sm">{c.caption}</span>
                <span className="polaroid-caption text-xs text-rust">{c.date}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 flex justify-center">
          <button
            onClick={() => scrollTo("pricing")}
            className="stamp-btn cursor-pointer rounded-sm bg-sepia px-6 py-3 font-type text-sm uppercase tracking-[0.18em] text-film"
          >
            See the editions
          </button>
        </div>
      </div>
    </section>
  )
}
