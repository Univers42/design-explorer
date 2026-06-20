import { VideoBg } from "@/components/VideoBg"

function StatBlock({
  value,
  caption,
  dividerSide,
  rotation,
  className,
}: {
  value: string
  caption: string
  dividerSide: "left" | "right"
  rotation: number
  className?: string
}) {
  const divider = (
    <span
      aria-hidden
      className="hidden h-px w-24 bg-white/40 md:block"
      style={{ transform: `rotate(${rotation}deg)` }}
    />
  )
  return (
    <div className={`absolute z-10 ${className ?? ""}`}>
      <div className="flex items-center gap-4">
        {dividerSide === "left" ? divider : null}
        <div className={dividerSide === "right" ? "text-right" : ""}>
          <div className="font-display text-2xl font-medium tracking-tight sm:text-4xl md:text-5xl">
            {value}
          </div>
          <div className="mt-1 text-[10px] font-light text-white/70 sm:text-xs md:text-sm">
            {caption}
          </div>
        </div>
        {dividerSide === "right" ? divider : null}
      </div>
    </div>
  )
}

export function Hero() {
  return (
    <section
      id="top"
      className="relative h-screen min-h-screen w-full overflow-hidden bg-black"
    >
      <VideoBg
        src="/hero.mp4"
        overlayClassName="bg-gradient-to-b from-black/40 via-black/20 to-black/60"
      />

      <div className="relative mx-auto h-full w-full max-w-[1320px]">
        {/* Three massive display words */}
        <h1 className="hero-title font-display absolute top-[20%] left-3 text-[24vw] font-medium text-white sm:top-[18%] sm:left-4 md:top-[18%] md:left-10 md:text-[18vw]">
          shelter
        </h1>
        <span className="hero-title font-display absolute top-[36%] right-3 text-[24vw] font-medium text-white sm:top-[38%] sm:right-4 md:right-10 md:text-[18vw]">
          user
        </span>
        <span className="hero-title font-display absolute top-[56%] left-[10%] text-[24vw] font-medium text-white sm:top-[58%] sm:left-[18%] md:left-[28%] md:text-[18vw]">
          info
        </span>

        {/* Supporting copy */}
        <p className="absolute top-[48%] left-4 z-10 max-w-[220px] text-[13px] leading-relaxed font-light text-white/90 sm:top-[46%] sm:left-6 sm:max-w-[300px] sm:text-[18px] md:left-10">
          we are holding each file with supreme care, granting user with safety
          in all place.
        </p>

        {/* Stat blocks */}
        <StatBlock
          value="+2.7b"
          caption="mb info was concealed"
          dividerSide="right"
          rotation={-20}
          className="bottom-[7%] left-4 sm:left-6 md:left-10"
        />
        <StatBlock
          value="+90k"
          caption="ventures run"
          dividerSide="left"
          rotation={20}
          className="top-[14%] right-4 sm:right-6 md:right-10"
        />
        <StatBlock
          value="+450k"
          caption="transfers"
          dividerSide="left"
          rotation={-20}
          className="right-4 bottom-[7%] sm:right-6 md:right-10"
        />
      </div>

      {/* Bottom fade into the page */}
      <div className="pointer-events-none absolute right-0 bottom-0 left-0 h-48 bg-gradient-to-b from-transparent to-black" />
    </section>
  )
}
