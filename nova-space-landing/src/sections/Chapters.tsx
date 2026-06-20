import { Reveal } from "@/components/Reveal"
import { Parallax } from "@/components/Parallax"
import { cn } from "@/lib/utils"

type ChapterDef = {
  id: string
  no: string
  kicker: string
  title: string
  lede: string
  body: string
  accent: string // css var name
  stats: { value: string; label: string }[]
  align: "left" | "right"
}

const CHAPTERS: ChapterDef[] = [
  {
    id: "chapter-ignition",
    no: "01",
    kicker: "Chapter One · Ignition",
    title: "How do we get to space?",
    lede: "It starts with fire held in perfect tension.",
    body: "Nine staged combustion engines breathe liquid oxygen and methane in a controlled storm. For three seconds the rocket fights its own weight on the pad — then commits. NOVA's Ignition Sequence balances thrust, gimbal and grid-fin authority a thousand times a second, turning raw chemistry into a clean, vertical line.",
    accent: "story-ignition",
    align: "left",
    stats: [
      { value: "7.6M", label: "lbf liftoff thrust" },
      { value: "9", label: "first-stage engines" },
      { value: "T-3s", label: "commit window" },
    ],
  },
  {
    id: "chapter-ascent",
    no: "02",
    kicker: "Chapter Two · Ascent",
    title: "Through the loudest air.",
    lede: "Max-Q — the moment of greatest stress.",
    body: "Eighty seconds in, the vehicle meets maximum dynamic pressure: the air pushes back hardest exactly as the engines throttle down to ride the shock. NOVA's airframe is tuned for this single, violent passage. Clear it, and the sky thins to indigo, then to black.",
    accent: "story-ascent",
    align: "right",
    stats: [
      { value: "Mach 1.2", label: "at Max-Q" },
      { value: "67 kPa", label: "peak dynamic pressure" },
      { value: "T+80s", label: "throttle bucket" },
    ],
  },
  {
    id: "chapter-orbit",
    no: "03",
    kicker: "Chapter Three · Orbit",
    title: "The silence beyond the sky.",
    lede: "Engine cut-off. The story goes quiet.",
    body: "The second stage trims a path measured in centimetres per second. Payload fairings fall away; a satellite drifts free into a sun-synchronous track it will keep for fifteen years. From here, every NOVA mission becomes someone else's beginning — weather we can predict, connections we can keep, eyes turned back toward home.",
    accent: "story-orbit",
    align: "left",
    stats: [
      { value: "< 5 cm/s", label: "insertion accuracy" },
      { value: "550 km", label: "target altitude" },
      { value: "98.6°", label: "sun-sync inclination" },
    ],
  },
  {
    id: "chapter-deep",
    no: "04",
    kicker: "Chapter Four · Deep Space",
    title: "Where the map runs out.",
    lede: "Five decades. One direction: further.",
    body: "Beyond Earth orbit the trajectories stretch into years. NOVA's deep-space kick stages have threaded gravity assists, parked landers and carried instruments past the asteroid belt. The story doesn't end at the edge of the page — it just keeps being written, one launch at a time.",
    accent: "story-deep",
    align: "right",
    stats: [
      { value: "240+", label: "missions flown" },
      { value: "50 yrs", label: "of spaceflight" },
      { value: "99.4%", label: "mission success" },
    ],
  },
]

/** A single illustrative SVG "scene" per chapter, tinted to its accent. */
function ChapterVisual({ accent, no }: { accent: string; no: string }) {
  const color = `hsl(var(--${accent}))`
  return (
    <div className="relative aspect-square w-full overflow-hidden border border-nav-border">
      <div className="absolute inset-0 space-base" />
      {/* orbit rings */}
      <Parallax speed={-0.12} className="absolute inset-0">
        <svg viewBox="0 0 400 400" className="h-full w-full">
          <defs>
            <radialGradient id={`glow-${no}`} cx="50%" cy="62%" r="55%">
              <stop offset="0%" stopColor={color} stopOpacity="0.55" />
              <stop offset="55%" stopColor={color} stopOpacity="0.08" />
              <stop offset="100%" stopColor={color} stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="400" height="400" fill={`url(#glow-${no})`} />
          {[150, 110, 70].map((r, i) => (
            <circle
              key={r}
              cx="200"
              cy="248"
              r={r}
              fill="none"
              stroke={color}
              strokeOpacity={0.4 - i * 0.08}
              strokeWidth="1"
            />
          ))}
          {/* a small craft on the inner ring */}
          <g
            style={{
              transformOrigin: "200px 248px",
              animation: "star-drift 0s",
            }}
          >
            <circle cx="270" cy="248" r="4" fill={color} />
          </g>
          {/* trajectory arc */}
          <path
            d="M40 360 Q200 40 360 120"
            fill="none"
            stroke={color}
            strokeWidth="1.5"
            strokeDasharray="2 6"
            strokeOpacity="0.7"
          />
        </svg>
      </Parallax>
      <div className="absolute left-4 top-4 font-display text-7xl font-black leading-none text-foreground/8">
        {no}
      </div>
      <div
        className="absolute bottom-4 right-4 h-2 w-2"
        style={{ background: color }}
      />
    </div>
  )
}

function Chapter({ c }: { c: ChapterDef }) {
  const right = c.align === "right"
  const accentVar = { ["--ca" as string]: `hsl(var(--${c.accent}))` }

  return (
    <section
      id={c.id}
      style={accentVar as React.CSSProperties}
      className="relative mx-auto w-full max-w-7xl scroll-mt-24 px-6 py-24 md:px-8 md:py-32"
    >
      {/* chapter divider rhythm */}
      <div className="mb-12 flex gap-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="h-px flex-1 div-line" />
        ))}
      </div>

      <div
        className={cn(
          "grid items-center gap-10 lg:grid-cols-2 lg:gap-16",
          right && "lg:[direction:rtl]"
        )}
      >
        {/* text column (reset direction so content reads ltr) */}
        <div className={cn(right && "lg:[direction:ltr]")}>
          <Reveal from={right ? "right" : "left"}>
            <div className="mb-6 flex items-center gap-4 font-body text-xs uppercase tracking-[0.35em] text-muted-foreground">
              <span
                className="font-display text-base font-bold"
                style={{ color: "var(--ca)" }}
              >
                {c.no}
              </span>
              <span className="h-px w-10 div-line" />
              <span>{c.kicker}</span>
            </div>
          </Reveal>

          <Reveal from="up" delay={80}>
            <h2 className="font-display text-3xl font-light leading-[1.02] tracking-tight text-foreground md:text-5xl">
              {c.title}
            </h2>
          </Reveal>

          <Reveal from="up" delay={160}>
            <p
              className="mt-5 font-display text-lg font-medium md:text-xl"
              style={{ color: "var(--ca)" }}
            >
              {c.lede}
            </p>
          </Reveal>

          <Reveal from="up" delay={220}>
            <p className="mt-4 max-w-xl font-body text-base leading-relaxed text-muted-foreground">
              {c.body}
            </p>
          </Reveal>

          <Reveal from="up" delay={300}>
            <dl className="mt-10 grid grid-cols-3 border-t border-nav-border">
              {c.stats.map((s, i) => (
                <div
                  key={s.label}
                  className={cn(
                    "py-5 pr-4",
                    i > 0 && "border-l border-nav-border pl-4"
                  )}
                >
                  <dt
                    className="font-display text-2xl font-bold md:text-3xl"
                    style={{ color: "var(--ca)" }}
                  >
                    {s.value}
                  </dt>
                  <dd className="mt-1 font-body text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                    {s.label}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        {/* visual column */}
        <div className={cn(right && "lg:[direction:ltr]")}>
          <Reveal from={right ? "left" : "right"} delay={120}>
            <ChapterVisual accent={c.accent} no={c.no} />
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export function Chapters() {
  return (
    <div>
      {CHAPTERS.map((c) => (
        <Chapter key={c.id} c={c} />
      ))}
    </div>
  )
}

export const CHAPTER_META = CHAPTERS.map((c) => ({
  id: c.id,
  no: c.no,
  label: c.kicker.split("·")[1]?.trim() ?? c.title,
  accent: c.accent,
}))
