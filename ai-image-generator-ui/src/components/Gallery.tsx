import { useMemo, useState } from "react"
import { Maximize2, Hash } from "lucide-react"
import { GALLERY } from "@/data"
import { FadeUp } from "@/components/FadeUp"
import { Corners, Eyebrow } from "@/components/HudBits"
import { cn } from "@/lib/utils"

function Swatch({ seed, hue }: { seed: number; hue: number }) {
  const cells = useMemo(() => {
    const out: string[] = []
    let x = seed
    const rnd = () => {
      x = (x * 9301 + 49297) % 233280
      return x / 233280
    }
    for (let i = 0; i < 36; i++) {
      const h = hue - 24 + rnd() * 60
      const s = 50 + rnd() * 40
      const l = 18 + rnd() * 48
      out.push(`hsl(${h} ${s}% ${l}%)`)
    }
    return out
  }, [seed, hue])

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden">
      <div className="grid h-full w-full grid-cols-6 grid-rows-6">
        {cells.map((c, i) => (
          <div key={i} style={{ backgroundColor: c }} />
        ))}
      </div>
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-40" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,transparent_40%,rgba(3,6,10,0.9))]" />
    </div>
  )
}

export function Gallery() {
  const [active, setActive] = useState<number | null>(null)
  const item = active !== null ? GALLERY[active] : null

  return (
    <section id="gallery" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <FadeUp className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <Eyebrow marker="lime">OUTPUT BUFFER · LATEST RENDERS</Eyebrow>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              Frames from the <span className="text-cyan text-glow">forge</span>
            </h2>
          </div>
          <p className="max-w-sm font-mono text-xs leading-relaxed text-muted">
            Every tile is a live latent signature. Click any frame to inspect its
            seed and synthesis parameters.
          </p>
        </FadeUp>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {GALLERY.map((g, i) => (
            <FadeUp key={g.seed} delay={i * 0.05}>
              <button
                onClick={() => setActive(i)}
                className="hud-panel chamfer group relative block w-full cursor-pointer overflow-hidden text-left transition-all duration-300 hover:box-glow"
              >
                <Corners />
                <Swatch seed={g.seed} hue={g.hue} />
                <div className="pointer-events-none absolute right-3 top-3 grid h-8 w-8 place-items-center border border-cyan/40 bg-void/70 text-cyan opacity-0 transition-opacity group-hover:opacity-100">
                  <Maximize2 className="h-4 w-4" />
                </div>
                <div className="flex items-center justify-between border-t border-cyan/15 px-4 py-3">
                  <div>
                    <div className="font-mono text-[0.6rem] tracking-[0.2em] text-cyan">
                      {g.tag}
                    </div>
                    <div className="font-mono text-[0.7rem] text-muted">{g.label}</div>
                  </div>
                  <span className="flex items-center gap-1 font-mono text-[0.6rem] text-faint">
                    <Hash className="h-3 w-3" />
                    {g.seed}
                  </span>
                </div>
              </button>
            </FadeUp>
          ))}
        </div>
      </div>

      {/* inspect dialog */}
      {item && (
        <div
          className="fixed inset-0 z-[60] grid place-items-center bg-void/85 p-4 backdrop-blur-sm"
          onClick={() => setActive(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="hud-panel chamfer scanlines relative w-full max-w-lg p-4 box-glow"
            onClick={(e) => e.stopPropagation()}
          >
            <Corners />
            <div className="mb-3 flex items-center justify-between font-mono text-[0.65rem] uppercase tracking-[0.22em]">
              <span className="text-cyan">INSPECT · {item.tag}</span>
              <button
                onClick={() => setActive(null)}
                className="cursor-pointer border border-cyan/30 px-2 py-0.5 text-cyan hover:bg-cyan/10"
              >
                CLOSE [X]
              </button>
            </div>
            <div className="chamfer-sm overflow-hidden border border-cyan/25">
              <Swatch seed={item.seed} hue={item.hue} />
            </div>
            <div className="mt-3 grid grid-cols-2 gap-x-4 font-mono text-xs">
              <Row k="PROMPT" v={item.label} />
              <Row k="CLASS" v={item.tag} accent={cn("text-cyan")} />
              <Row k="SEED" v={String(item.seed)} accent="text-lime" />
              <Row k="SAMPLER" v="DPM++ 2M" />
              <Row k="STEPS" v="34" accent="text-amber" />
              <Row k="RES" v="2048²" />
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

function Row({ k, v, accent }: { k: string; v: string; accent?: string }) {
  return (
    <div className="flex items-baseline justify-between gap-2 border-b border-cyan/10 py-1.5">
      <span className="text-faint tracking-widest">{k}</span>
      <span className={cn("truncate text-right text-ink", accent)}>{v}</span>
    </div>
  )
}
