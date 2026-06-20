import { useEffect, useRef, useState } from "react"
import { ArrowDown, Sparkles, Leaf } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SporeField } from "@/components/SporeField"

export function Hero() {
  const wrap = useRef<HTMLDivElement | null>(null)
  const [mx, setMx] = useState(0)
  const [my, setMy] = useState(0)

  // smooth mouse parallax (lerp toward target)
  useEffect(() => {
    let tx = 0
    let ty = 0
    let cx = 0
    let cy = 0
    let raf = 0
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const onMove = (e: MouseEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2
      ty = (e.clientY / window.innerHeight - 0.5) * 2
    }
    const tick = () => {
      cx += (tx - cx) * 0.07
      cy += (ty - cy) * 0.07
      setMx(cx)
      setMy(cy)
      raf = requestAnimationFrame(tick)
    }
    if (!reduced) {
      window.addEventListener("mousemove", onMove)
      raf = requestAnimationFrame(tick)
    }
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("mousemove", onMove)
    }
  }, [])

  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <section
      ref={wrap}
      id="origin"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-20"
    >
      {/* living generative field */}
      <SporeField />

      {/* breathing morphing biolum blobs */}
      <div
        className="pointer-events-none absolute -left-32 top-10 h-[34rem] w-[34rem] animate-morph-slow animate-pulse-glow bg-chloro/25"
        style={{ transform: `translate3d(${mx * 26}px, ${my * 26}px, 0)` }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-0 h-[30rem] w-[30rem] animate-morph animate-pulse-glow bg-biolum/25"
        style={{ transform: `translate3d(${mx * -34}px, ${my * -22}px, 0)`, animationDelay: "2s" }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute left-1/2 top-1/3 h-72 w-72 animate-morph-slow animate-pulse-glow bg-cell/20"
        style={{ transform: `translate3d(${mx * 18}px, ${my * 30}px, 0)`, animationDelay: "4s" }}
        aria-hidden
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-5 lg:grid-cols-[1.05fr_0.95fr]">
        {/* copy */}
        <div className="reveal in-view">
          <span className="glass-cell inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs uppercase tracking-[0.22em] text-biolum-2">
            <Sparkles className="size-3.5" />
            Mythic nature brand
          </span>

          <h1 className="mt-6 font-display text-[clamp(2.8rem,7vw,5.4rem)] leading-[0.98] text-spore">
            Living rituals,{" "}
            <span className="text-biolum-grad text-glow italic">grown</span>
            <br />
            from the wild.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-mist">
            Mythos cultivates botanicals that behave like living tissue —
            breathing formulas, bioluminescent actives and generative care
            drawn from nine untamed biomes. Skincare that grows with you, not
            against you.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Button size="lg" onClick={() => go("#membership")}>
              <Leaf className="size-4" />
              Begin your ritual
            </Button>
            <Button size="lg" variant="outline" onClick={() => go("#biome")}>
              Explore the biome
            </Button>
          </div>

          <dl className="mt-12 grid max-w-md grid-cols-3 gap-6">
            {[
              ["100%", "Wild-grown"],
              ["28", "Night cycle"],
              ["9", "Biomes"],
            ].map(([v, l]) => (
              <div key={l}>
                <dt className="font-display text-3xl text-biolum">{v}</dt>
                <dd className="mt-1 text-xs uppercase tracking-widest text-mist/70">
                  {l}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* organic specimen — breathing morphing cell with SVG growth */}
        <div className="relative mx-auto hidden aspect-square w-full max-w-md place-items-center lg:grid">
          <div
            className="absolute inset-0 animate-morph animate-breathe bg-gradient-to-br from-bark/80 via-void-2/70 to-bark/60 glow-biolum backdrop-blur-sm"
            style={{ transform: `translate3d(${mx * -14}px, ${my * -14}px, 0)` }}
          />
          <Specimen className="relative z-10 w-[78%]" style={{ transform: `translate3d(${mx * 12}px, ${my * 12}px, 0)` }} />
          {/* orbiting cell */}
          <div
            className="absolute right-2 top-6 grid size-20 animate-breathe place-items-center rounded-full glass-cell text-biolum"
            style={{ transform: `translate3d(${mx * 30}px, ${my * 30}px, 0)`, animationDelay: "1.5s" }}
          >
            <Sparkles className="size-7" />
          </div>
          <div
            className="absolute bottom-4 left-0 grid size-16 animate-breathe place-items-center rounded-full glass-cell text-cell"
            style={{ transform: `translate3d(${mx * -28}px, ${my * 22}px, 0)`, animationDelay: "3s" }}
          >
            <Leaf className="size-6" />
          </div>
        </div>
      </div>

      <button
        onClick={() => go("#biome")}
        className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2 cursor-pointer rounded-full p-2 text-biolum/70 transition-colors hover:text-biolum"
        aria-label="Scroll to next section"
      >
        <ArrowDown className="size-6 animate-bounce" />
      </button>
    </section>
  )
}

/** Generative botanical specimen: a morphing cell with animated growing veins. */
function Specimen({
  className,
  style,
}: {
  className?: string
  style?: React.CSSProperties
}) {
  return (
    <svg
      viewBox="0 0 240 240"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="cellFill" cx="42%" cy="38%" r="70%">
          <stop offset="0%" stopColor="#00ffe0" stopOpacity="0.55" />
          <stop offset="55%" stopColor="#00ff41" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#04130c" stopOpacity="0.05" />
        </radialGradient>
        <linearGradient id="vein" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#38e8ff" />
          <stop offset="100%" stopColor="#ff9bbd" />
        </linearGradient>
      </defs>

      {/* breathing nucleus */}
      <g style={{ transformOrigin: "120px 120px" }}>
        <path
          fill="url(#cellFill)"
          stroke="#00ffe0"
          strokeOpacity="0.5"
          strokeWidth="1.4"
        >
          <animate
            attributeName="d"
            dur="14s"
            repeatCount="indefinite"
            values="
              M120,28 C168,28 212,72 212,120 C212,168 168,212 120,212 C72,212 28,168 28,120 C28,72 72,28 120,28 Z;
              M120,34 C176,40 206,78 204,124 C202,170 160,206 116,206 C70,206 32,164 36,116 C40,72 78,28 120,34 Z;
              M120,28 C168,28 212,72 212,120 C212,168 168,212 120,212 C72,212 28,168 28,120 C28,72 72,28 120,28 Z"
          />
        </path>
      </g>

      {/* growing veins (generative dash growth) */}
      {[
        "M120,120 C120,90 110,60 96,40",
        "M120,120 C150,108 178,90 196,72",
        "M120,120 C112,150 96,178 78,196",
        "M120,120 C150,140 176,158 200,164",
        "M120,120 C92,134 64,150 44,176",
      ].map((d, i) => (
        <path
          key={i}
          d={d}
          fill="none"
          stroke="url(#vein)"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeDasharray="200"
          strokeDashoffset="200"
          opacity="0.85"
          style={{ animation: `dash 3s ease-out ${0.3 + i * 0.25}s forwards` }}
        />
      ))}

      {/* pulsing organelles */}
      {[
        [96, 40, 5, "#38e8ff"],
        [196, 72, 4, "#00ff41"],
        [78, 196, 5, "#ff9bbd"],
        [200, 164, 4, "#ffd56b"],
        [44, 176, 4, "#00ffe0"],
      ].map(([cx, cy, r, c], i) => (
        <circle key={i} cx={cx as number} cy={cy as number} r={r as number} fill={c as string}>
          <animate
            attributeName="r"
            values={`${r};${(r as number) + 2};${r}`}
            dur="4s"
            begin={`${i * 0.4}s`}
            repeatCount="indefinite"
          />
          <animate
            attributeName="opacity"
            values="0.6;1;0.6"
            dur="4s"
            begin={`${i * 0.4}s`}
            repeatCount="indefinite"
          />
        </circle>
      ))}
    </svg>
  )
}
