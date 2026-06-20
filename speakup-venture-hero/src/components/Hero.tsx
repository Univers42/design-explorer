import { useEffect, useRef, useState } from "react"
import { Gamepad2, Star, Zap, Heart } from "lucide-react"
import { PixelButton } from "./PixelButton"

/**
 * HERO — the Pixel Art showpiece.
 * Full-cover background video pushed through a pixelation pass + scanlines,
 * sitting under a tilemap grid, floating sprites, and a Press Start 2P
 * headline with extruded pixel shadows. An animated 8-bit gradient sky
 * covers the gap until the video reports it is actually `playing`.
 */
export function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    const onPlaying = () => setPlaying(true)
    v.addEventListener("playing", onPlaying)
    // Best-effort autoplay kick for browsers that need it.
    v.play().catch(() => {})
    return () => v.removeEventListener("playing", onPlaying)
  }, [])

  return (
    <section
      id="top"
      className="scanlines relative flex min-h-[100svh] flex-col overflow-hidden"
    >
      {/* Animated 8-bit "sky" fallback — always present, covered once video plays */}
      <div
        aria-hidden
        className="absolute inset-0 z-0"
        style={{
          background:
            "linear-gradient(180deg,#1a0a3a 0%, #2a0e52 35%, #4a1370 60%, #7a1a6a 80%, #ff5cd6 100%)",
        }}
      />
      {/* Pixel "stars" twinkling in the sky */}
      <div aria-hidden className="absolute inset-0 z-0 opacity-70 dither" />

      {/* Background video, pixelated + tinted to fit the palette */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 z-[1] h-full w-full object-cover transition-opacity duration-300"
        style={{
          imageRendering: "pixelated",
          filter: "contrast(1.15) saturate(1.35) brightness(0.85) hue-rotate(-8deg)",
          opacity: playing ? 0.55 : 0,
        }}
      >
        <source src="/hero.mp4" type="video/mp4" />
      </video>

      {/* Tilemap grid overlay */}
      <div aria-hidden className="tilegrid absolute inset-0 z-[2]" />

      {/* Dark vignette to keep the pixel text crisp on top of motion */}
      <div
        aria-hidden
        className="absolute inset-0 z-[3]"
        style={{
          background:
            "radial-gradient(120% 90% at 20% 30%, rgba(11,4,32,0.35) 0%, rgba(11,4,32,0.75) 70%, rgba(11,4,32,0.92) 100%)",
        }}
      />

      {/* Floating sprite decorations */}
      <FloatingSprite className="left-[6%] top-[24%] hidden text-coin md:block" delay="0s">
        <Star className="size-7" fill="currentColor" />
      </FloatingSprite>
      <FloatingSprite className="right-[10%] top-[30%] text-cyan" delay="0.3s">
        <Zap className="size-7" fill="currentColor" />
      </FloatingSprite>
      <FloatingSprite className="right-[18%] bottom-[22%] hidden text-magenta md:block" delay="0.15s">
        <Heart className="size-6" fill="currentColor" />
      </FloatingSprite>

      {/* Spacer for fixed nav */}
      <div className="h-24" />

      {/* Hero content */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 pb-16 md:px-10">
        {/* level badge */}
        <div className="mb-7 inline-flex w-fit items-center gap-2 border-4 border-ink bg-night px-4 py-2 pixel-shadow-sm">
          <Gamepad2 className="size-4 text-slime anim-bob" />
          <span className="font-pixel text-[10px] text-paper">
            CREATIVE VENTURE STUDIO
          </span>
          <span className="anim-blink font-pixel text-[10px] text-coin">_</span>
        </div>

        <h1 className="font-pixel uppercase leading-[1.35] text-pixel-shadow">
          <span className="block text-3xl text-paper sm:text-4xl md:text-5xl lg:text-6xl">
            Crafting
          </span>
          <span className="mt-3 block text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
            <span className="text-paper">the </span>
            <span className="anim-palette">improbable</span>
          </span>
        </h1>

        {/* terminal-style subcopy */}
        <p className="mt-8 max-w-xl border-l-4 border-coin pl-4 font-terminal text-2xl leading-snug text-paper md:text-3xl">
          We bring your boldest digital visions to reality.
          <br className="hidden sm:block" />
          Because <span className="text-coin">&ldquo;it cannot be done&rdquo;</span> is where
          we all begin now.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
          <PixelButton tone="red" asChildHref="#contact" className="px-8 py-4 text-xs">
            Begin a venture
          </PixelButton>
          <PixelButton tone="ghost" asChildHref="#projects" className="px-8 py-4 text-xs">
            View projects
          </PixelButton>
          <span className="anim-blink mt-2 font-pixel text-[10px] text-coin sm:ml-3 sm:mt-0">
            ▶ PRESS START
          </span>
        </div>
      </div>

      {/* Bottom HUD ticker */}
      <div className="relative z-10 border-y-4 border-ink bg-void/90">
        <div className="mx-auto flex max-w-7xl items-center gap-6 overflow-hidden px-5 py-3 md:px-10">
          <span className="shrink-0 bg-coin px-2 py-1 font-pixel text-[9px] text-ink">
            P1
          </span>
          <div className="flex items-center gap-8 whitespace-nowrap font-terminal text-xl text-mist">
            <span>SCORE <span className="text-slime">999999</span></span>
            <span>LIVES <span className="text-arcade-red">∞</span></span>
            <span>WORLD <span className="text-cyan">1-1</span></span>
            <span className="text-coin">★ NOW LOADING YOUR IDEA…</span>
          </div>
        </div>
      </div>
    </section>
  )
}

function FloatingSprite({
  children,
  className,
  delay,
}: {
  children: React.ReactNode
  className?: string
  delay: string
}) {
  return (
    <div
      aria-hidden
      className={`anim-bob absolute z-[6] ${className ?? ""}`}
      style={{ animationDelay: delay }}
    >
      <div className="grid size-12 place-items-center border-4 border-ink bg-void pixel-shadow-sm">
        {children}
      </div>
    </div>
  )
}
