import { useEffect, useRef, useState } from "react"
import { ArrowUpRight } from "lucide-react"
import { FadeUp } from "@/components/FadeUp"
import { SectionHeader } from "@/components/SectionHeader"

const WORLDS = [
  { name: "Aurora Atrium", tag: "Architecture" },
  { name: "Deep Field", tag: "Astronomy" },
  { name: "Neon Souk", tag: "Commerce" },
  { name: "Quiet Forest", tag: "Wellness" },
]

export function Showcase() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    const onPlaying = () => setPlaying(true)
    v.addEventListener("playing", onPlaying)
    const p = v.play()
    if (p && typeof p.catch === "function") p.catch(() => {})
    return () => v.removeEventListener("playing", onPlaying)
  }, [])

  return (
    <section id="showcase" className="relative mx-auto max-w-7xl px-5 py-24 md:px-12 md:py-32">
      <SectionHeader
        eyebrow="Showcase"
        title={
          <>
            Worlds rendered in{" "}
            <span className="text-gradient">real time.</span>
          </>
        }
        body="A glimpse of environments built and shipped on NeoVision by studios around the world."
      />

      <FadeUp className="mt-16">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 ring-glow">
          {/* aurora fallback behind video */}
          <div className="absolute inset-0 bg-[#0a1020]" />
          <div className="nv-aurora nv-aurora-1 absolute" />
          <div className="nv-aurora nv-aurora-2 absolute" />
          <video
            ref={videoRef}
            src="/hero.mp4"
            muted
            loop
            playsInline
            autoPlay
            aria-hidden="true"
            className="relative aspect-video w-full object-cover transition-opacity duration-1000"
            style={{ opacity: playing ? 1 : 0 }}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070b16] via-transparent to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 flex flex-col gap-3 p-6 md:flex-row md:items-end md:justify-between md:p-8">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-gold">Featured world</p>
              <h3 className="mt-1 font-display text-2xl font-light text-foreground md:text-3xl">
                Aurora Atrium
              </h3>
            </div>
            <a
              href="#pricing"
              className="inline-flex w-fit cursor-pointer items-center gap-2 rounded-full glass px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
              Explore worlds <ArrowUpRight className="size-4" />
            </a>
          </div>
        </div>
      </FadeUp>

      <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4">
        {WORLDS.map((w, i) => (
          <FadeUp
            key={w.name}
            delay={i * 0.06}
            className="group cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-card/40"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <div
                className="absolute inset-0 transition-transform duration-500 group-hover:scale-110"
                style={{
                  background: `radial-gradient(120% 90% at ${20 + i * 20}% 20%, rgba(245,158,11,0.45), transparent 55%), radial-gradient(110% 90% at 80% 90%, rgba(139,92,246,0.5), transparent 55%), #0d1326`,
                }}
              />
              <div className="grid-bg absolute inset-0 opacity-60" />
            </div>
            <div className="p-4">
              <p className="text-[10px] uppercase tracking-[0.2em] text-violet-2">{w.tag}</p>
              <h4 className="mt-1 font-display text-sm font-medium text-foreground">{w.name}</h4>
            </div>
          </FadeUp>
        ))}
      </div>
    </section>
  )
}
