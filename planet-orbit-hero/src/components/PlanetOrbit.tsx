import { cn } from "@/lib/utils"

/**
 * Signature hero showpiece: a glowing planet wrapped in animated orbital rings
 * with traveling satellites. Pure CSS/SVG, no external assets. The whole point
 * of "Planet Orbit" + Modern Dark (Cinema).
 */
export function PlanetOrbit({ className }: { className?: string }) {
  return (
    <div className={cn("relative aspect-square w-full max-w-[34rem]", className)}>
      {/* Accent glow halo */}
      <div className="absolute inset-0 rounded-full bg-accent/25 blur-[90px]" />

      {/* Outer orbit ring */}
      <div className="absolute inset-0 animate-orbit-slow">
        <div className="absolute inset-0 rounded-full border border-white/10" />
        <div className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-3 shadow-[0_0_18px_4px_rgba(56,189,248,0.7)]" />
      </div>

      {/* Mid orbit ring (reverse) */}
      <div className="absolute inset-[12%] animate-orbit-rev">
        <div className="absolute inset-0 rounded-full border border-white/[0.07]" />
        <div className="absolute right-0 top-1/2 h-2.5 w-2.5 translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-2 shadow-[0_0_16px_4px_rgba(139,92,246,0.7)]" />
      </div>

      {/* Inner orbit ring */}
      <div className="absolute inset-[26%] animate-orbit">
        <div className="absolute inset-0 rounded-full border border-dashed border-white/10" />
        <div className="absolute bottom-0 left-1/2 h-2 w-2 -translate-x-1/2 translate-y-1/2 rounded-full bg-accent shadow-[0_0_14px_4px_rgba(94,106,210,0.8)]" />
      </div>

      {/* The planet */}
      <div className="absolute inset-[37%] animate-bob">
        <div className="relative h-full w-full overflow-hidden rounded-full bg-[radial-gradient(circle_at_32%_28%,#7c84e6_0%,#5e6ad2_30%,#2b2f63_64%,#0b0c1c_100%)] shadow-[inset_-22px_-22px_60px_rgba(0,0,0,0.75),0_0_60px_-6px_rgba(94,106,210,0.6)]">
          {/* surface bands */}
          <div className="absolute -left-6 top-[34%] h-3 w-[140%] rotate-[-12deg] rounded-full bg-white/10 blur-[2px]" />
          <div className="absolute -left-6 top-[58%] h-2 w-[140%] rotate-[-12deg] rounded-full bg-black/30 blur-[2px]" />
          {/* terminator shadow */}
          <div className="absolute inset-0 rounded-full bg-[linear-gradient(115deg,transparent_42%,rgba(2,2,3,0.6)_100%)]" />
          {/* atmosphere rim light */}
          <div className="absolute inset-0 rounded-full shadow-[inset_8px_8px_22px_rgba(140,150,255,0.35)]" />
        </div>
      </div>

      {/* Twinkling stars */}
      {STARS.map((s, i) => (
        <span
          key={i}
          className="absolute block rounded-full bg-white animate-twinkle"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: s.r,
            height: s.r,
            animationDelay: `${s.d}s`,
          }}
        />
      ))}
    </div>
  )
}

const STARS = [
  { x: 8, y: 18, r: 2, d: 0 },
  { x: 92, y: 30, r: 1.5, d: 1.2 },
  { x: 16, y: 78, r: 1.5, d: 0.6 },
  { x: 80, y: 84, r: 2, d: 2.1 },
  { x: 50, y: 6, r: 1.5, d: 1.6 },
  { x: 4, y: 52, r: 1.5, d: 0.9 },
  { x: 96, y: 60, r: 2, d: 2.6 },
  { x: 64, y: 94, r: 1.5, d: 1.4 },
]
