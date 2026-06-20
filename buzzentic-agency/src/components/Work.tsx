import { Play, TrendingUp } from "lucide-react"
import { Reveal } from "@/components/Reveal"
import { SectionHead } from "@/components/SectionHead"

/* Flat showcase: solid-color reel tiles (no images, no gradients) with a hard
   play glyph and a flat metric chip. Pure color blocking. */
const REELS = [
  { brand: "Nomad Coffee", metric: "4.2M views", tag: "TikTok", bg: "bg-flame", on: "text-paper" },
  { brand: "Loop Fitness", metric: "880K shares", tag: "Reels", bg: "bg-sky", on: "text-paper" },
  { brand: "Pixel Skincare", metric: "#1 trending", tag: "Shorts", bg: "bg-mint", on: "text-paper" },
  { brand: "Drift Audio", metric: "2.7M views", tag: "TikTok", bg: "bg-grape", on: "text-paper" },
  { brand: "Field & Fork", metric: "1.1M views", tag: "Reels", bg: "bg-buzz", on: "text-ink" },
  { brand: "Hyper Sneaks", metric: "640K saves", tag: "Shorts", bg: "bg-ink", on: "text-paper" },
]

export function Work() {
  return (
    <section id="work" className="bg-paper py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHead
          kicker="Selected work"
          title="Reels that broke the feed"
          sub="A snapshot of campaigns where short-form did the heavy lifting. Tap a tile to feel the energy."
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {REELS.map((r, i) => (
            <Reveal key={r.brand} delay={(i % 3) * 0.06}>
              <button
                type="button"
                className={`group relative block aspect-[4/5] w-full cursor-pointer overflow-hidden rounded-[2px] border-2 border-ink ${r.bg} ${r.on} flat-t text-left hover:opacity-90`}
              >
                {/* flat geometric decoration — solid circle, no gradient */}
                <span
                  aria-hidden="true"
                  className="absolute -right-10 -top-10 size-40 rounded-full border-2 border-current opacity-30"
                />
                <span
                  aria-hidden="true"
                  className="absolute -left-8 bottom-16 size-24 rotate-45 border-2 border-current opacity-20"
                />

                {/* top tag */}
                <span className="absolute left-4 top-4 rounded-[2px] border-2 border-current px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.12em]">
                  {r.tag}
                </span>

                {/* center play */}
                <span className="absolute left-1/2 top-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-current flat-t group-hover:scale-110">
                  <Play className="size-7 fill-current" />
                </span>

                {/* bottom meta */}
                <span className="absolute inset-x-4 bottom-4 flex items-end justify-between">
                  <span className="text-xl font-extrabold tracking-tight">{r.brand}</span>
                  <span className="inline-flex items-center gap-1 text-sm font-bold">
                    <TrendingUp className="size-4" />
                    {r.metric}
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
