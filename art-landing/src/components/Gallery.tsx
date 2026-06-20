import { useState } from "react"
import { Heart } from "lucide-react"
import { FadeUp } from "@/components/FadeUp"
import { artworks } from "@/data"
import { cn } from "@/lib/utils"

function ArtCard({ art }: { art: (typeof artworks)[number] }) {
  const [liked, setLiked] = useState(false)
  return (
    <FadeUp rotate={art.rot} className="h-full">
      <article
        className="group relative flex h-full flex-col border-[3px] border-ink shadow-hard transition-all hover:-translate-x-[3px] hover:-translate-y-[3px] hover:shadow-hard-lg"
        style={{ background: art.bg }}
      >
        {/* tag */}
        <span className="absolute -left-2 -top-3 z-10 -rotate-6 border-[3px] border-ink bg-paper px-2 py-0.5 font-black text-xs uppercase shadow-hard">
          {art.tag}
        </span>

        {/* "artwork" — generated chaos panel */}
        <div
          className="relative aspect-square overflow-hidden border-b-[3px] border-ink"
          style={{
            backgroundColor: art.fg,
            backgroundImage:
              "repeating-conic-gradient(var(--color-ink) 0% 8%, transparent 8% 16%)",
            backgroundSize: "48px 48px",
          }}
        >
          <div
            aria-hidden
            className="absolute inset-0 mix-blend-multiply"
            style={{ background: art.bg, opacity: 0.55 }}
          />
          <span
            className="absolute inset-0 grid place-items-center font-shade text-5xl text-paper sm:text-6xl"
            style={{ WebkitTextStroke: "1.5px var(--color-ink)" }}
          >
            #{art.id}
          </span>
        </div>

        <div className="flex flex-1 flex-col justify-between gap-3 bg-paper p-4">
          <div>
            <h3 className="font-black text-xl uppercase tracking-tight">{art.title}</h3>
            <p className="font-mono text-sm font-bold text-ink/70">{art.artist}</p>
          </div>
          <div className="flex items-center justify-between">
            <span className="border-[3px] border-ink bg-chaos-yellow px-2 py-1 font-black text-sm">
              {art.price}
            </span>
            <button
              onClick={() => setLiked((v) => !v)}
              aria-pressed={liked}
              aria-label={liked ? "Unlike" : "Like"}
              className={cn(
                "grid size-10 cursor-pointer place-items-center border-[3px] border-ink shadow-hard transition-all active:translate-x-[2px] active:translate-y-[2px] active:shadow-none",
                liked ? "bg-chaos-pink" : "bg-paper hover:bg-chaos-green"
              )}
            >
              <Heart className={cn("size-5", liked && "fill-ink")} />
            </button>
          </div>
        </div>
      </article>
    </FadeUp>
  )
}

export function Gallery() {
  return (
    <section id="gallery" className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <FadeUp rotate={-1}>
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-black text-5xl uppercase leading-none tracking-tighter sm:text-7xl">
            the
            <span className="ml-3 inline-block -rotate-2 bg-chaos-pink px-3 text-ink shadow-hard">
              feed
            </span>
          </h2>
          <p className="max-w-sm border-[3px] border-ink bg-chaos-cyan px-4 py-2 font-mono text-sm font-bold">
            a curated mess of 1/1s, editions + open drops. refreshed when we feel like it.
          </p>
        </div>
      </FadeUp>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {artworks.map((art) => (
          <ArtCard key={art.id} art={art} />
        ))}
      </div>
    </section>
  )
}
