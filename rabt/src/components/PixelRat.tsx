/**
 * PixelRat — inline SVG pixel-art rats (shape-rendering: crispEdges).
 * No external images: every rat is drawn from <rect> cells so it can never 404.
 * Several distinct rat "skins" + a runner wrapper that scurries across the screen.
 */

type RatVariant = "green" | "magenta" | "amber" | "cyan" | "gray"

const SKINS: Record<RatVariant, { body: string; dark: string; eye: string; ear: string }> = {
  green:   { body: "#3a5f3f", dark: "#243d28", eye: "#00ff41", ear: "#ff2e88" },
  magenta: { body: "#8a2c55", dark: "#5c1d39", eye: "#18e0ff", ear: "#ff89b9" },
  amber:   { body: "#8a6a1f", dark: "#5c4614", eye: "#0a0e0a", ear: "#ffcf66" },
  cyan:    { body: "#1f6a7a", dark: "#144651", eye: "#0a0e0a", ear: "#7fe9ff" },
  gray:    { body: "#4b524f", dark: "#2f3431", eye: "#00ff41", ear: "#9aa3a0" },
}

/**
 * A 16x12 pixel-grid rat. Built from a small string map so it stays crisp.
 * Legend: '.' empty, 'B' body, 'D' dark/belly+outline, 'E' eye, 'R' ear, 'T' tail
 */
const RAT_MAP = [
  "................",
  ".....BBB.....T..",
  "....BRBBB...TT..",
  "...BBBBBBB.TT...",
  "..BBBBBBBBTT....",
  "..BEBBBBBBB.....",
  "..BBBBBBBBBB....",
  "...DDBBBBBBB....",
  "....D.D..D.D....",
  "................",
  "................",
  "................",
]

export function PixelRat({
  variant = "green",
  size = 64,
  className = "",
  title = "a rat",
}: {
  variant?: RatVariant
  size?: number
  className?: string
  title?: string
}) {
  const skin = SKINS[variant]
  const cells: { x: number; y: number; fill: string }[] = []
  RAT_MAP.forEach((row, y) => {
    row.split("").forEach((ch, x) => {
      let fill: string | null = null
      if (ch === "B") fill = skin.body
      else if (ch === "D" || ch === "T") fill = skin.dark
      else if (ch === "E") fill = skin.eye
      else if (ch === "R") fill = skin.ear
      if (fill) cells.push({ x, y, fill })
    })
  })

  return (
    <svg
      width={size}
      height={(size / 16) * 12}
      viewBox="0 0 16 12"
      role="img"
      aria-label={title}
      shapeRendering="crispEdges"
      className={className}
      style={{ imageRendering: "pixelated", overflow: "visible" }}
    >
      <title>{title}</title>
      {cells.map((c, i) => (
        <rect key={i} x={c.x} y={c.y} width={1} height={1} fill={c.fill} />
      ))}
    </svg>
  )
}

/**
 * A taller, sitting "portrait" rat for the lore gallery — more detail.
 */
const RAT_SIT = [
  ".....RR....RR.....",
  "....RBBR..RBBR....",
  "....RBBR..RBBR....",
  ".....BBBBBBBB.....",
  "....BBBBBBBBBB....",
  "...BBEBBBBBBEBB...",
  "...BBBBWWWWBBBB...",
  "...BBBBBWWBBBBB..T",
  "...BBBBBBBBBBB.TT.",
  "....DDBBBBBBDD.T..",
  ".....BB....BB.....",
  ".....DD....DD.....",
]

export function PixelRatPortrait({
  variant = "gray",
  size = 120,
  className = "",
  title = "a portrait of a rat",
}: {
  variant?: RatVariant
  size?: number
  className?: string
  title?: string
}) {
  const skin = SKINS[variant]
  const cols = RAT_SIT[0].length
  const rows = RAT_SIT.length
  const cells: { x: number; y: number; fill: string }[] = []
  RAT_SIT.forEach((row, y) => {
    row.split("").forEach((ch, x) => {
      let fill: string | null = null
      if (ch === "B") fill = skin.body
      else if (ch === "D" || ch === "T") fill = skin.dark
      else if (ch === "E") fill = skin.eye
      else if (ch === "R") fill = skin.ear
      else if (ch === "W") fill = "#e9d9c3" // muzzle/teeth
      if (fill) cells.push({ x, y, fill })
    })
  })
  return (
    <svg
      width={size}
      height={(size / cols) * rows}
      viewBox={`0 0 ${cols} ${rows}`}
      role="img"
      aria-label={title}
      shapeRendering="crispEdges"
      className={className}
      style={{ imageRendering: "pixelated", overflow: "visible" }}
    >
      <title>{title}</title>
      {cells.map((c, i) => (
        <rect key={i} x={c.x} y={c.y} width={1} height={1} fill={c.fill} />
      ))}
    </svg>
  )
}

/**
 * RatRunner — a rat that scurries across whatever container it's placed in.
 * `direction` controls travel; `delay`/`duration`/`top` stagger them.
 */
export function RatRunner({
  variant = "green",
  size = 48,
  top = "40%",
  duration = 9,
  delay = 0,
  direction = "right",
  className = "",
}: {
  variant?: RatVariant
  size?: number
  top?: string
  duration?: number
  delay?: number
  direction?: "left" | "right"
  className?: string
}) {
  return (
    <div
      className={`rat-runner pointer-events-none absolute ${className}`}
      style={{
        top,
        left: 0,
        animation: `${direction === "right" ? "scurry-right" : "scurry-left"} ${duration}s linear ${delay}s infinite`,
      }}
      aria-hidden="true"
    >
      <div className="rat-bob">
        <PixelRat variant={variant} size={size} title="" />
      </div>
    </div>
  )
}
