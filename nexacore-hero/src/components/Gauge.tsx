import { cn } from "@/lib/utils"

type Props = {
  label: string
  value: string
  /** Resting needle angle in degrees (-50 .. 50). */
  needle: number
  tone?: "brass" | "green"
}

/** A skeuomorphic analog dial: glass face, tick marks, brass needle, LED. */
export function Gauge({ label, value, needle, tone = "brass" }: Props) {
  const ticks = Array.from({ length: 11 })
  return (
    <div className="grad-steel sk-raised sk-gloss tex-noise relative rounded-2xl border border-black/20 p-2.5 sm:p-3">
      <div className="sk-inset relative mx-auto aspect-square w-full overflow-hidden rounded-xl bg-[#14160f]">
        {/* glass radial sheen */}
        <div className="absolute inset-0 [background:radial-gradient(120%_90%_at_50%_0%,rgba(255,255,255,0.18),transparent_55%)]" />

        {/* tick marks */}
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
          {ticks.map((_, i) => {
            const a = (-50 + (i * 100) / 10) * (Math.PI / 180)
            const x1 = 50 + Math.sin(a) * 38
            const y1 = 56 - Math.cos(a) * 38
            const x2 = 50 + Math.sin(a) * 44
            const y2 = 56 - Math.cos(a) * 44
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={i >= 8 ? "#f6a609" : "#7d8a6f"}
                strokeWidth={i % 5 === 0 ? 2 : 1}
                strokeLinecap="round"
                opacity={0.85}
              />
            )
          })}
          {/* needle */}
          <g
            style={{
              transformOrigin: "50px 56px",
              transform: `rotate(${needle}deg)`,
              transition: "transform 700ms cubic-bezier(0.34,1.56,0.64,1)",
            }}
          >
            <line
              x1="50"
              y1="56"
              x2="50"
              y2="20"
              stroke={tone === "green" ? "#7ef0a3" : "#efd49a"}
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </g>
          <circle cx="50" cy="56" r="4" fill="#c69a4e" stroke="#3a2a10" strokeWidth="1" />
          <circle cx="50" cy="56" r="1.4" fill="#fff2d4" />
        </svg>

        {/* value readout */}
        <div className="absolute inset-x-0 bottom-1.5 flex flex-col items-center">
          <span
            className={cn(
              "font-mono text-sm font-bold leading-none sm:text-base",
              tone === "green" ? "text-led" : "text-brass-light"
            )}
          >
            {value}
          </span>
        </div>
      </div>
      <p className="mt-2 text-center font-mono text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-[#2c2a24]">
        {label}
      </p>
    </div>
  )
}
