import { useMemo } from "react"

/**
 * PixelSprite — renders authentic pixel art from an ASCII grid.
 * Each char maps to a palette colour; "." = transparent.
 * Rendered as a single <svg> of 1x1 rects so it scales crisp
 * with image-rendering: pixelated and never anti-aliases.
 */

export type Palette = Record<string, string>

const HERO: string[] = [
  "....bbbbbb....",
  "..bbwwwwwwbb..",
  ".bwwwwwwwwwwb.",
  ".bwkkwwwwkkwb.",
  ".bwkkwwwwkkwb.",
  ".bwwwwwwwwwwb.",
  ".bwwwrrrrwwwb.",
  "..bwwwwwwwwb..",
  "...gggggggg...",
  "..gghggggghg..",
  ".gghhgggghhgg.",
  ".gghhggggghhg.",
  "..gg.gggg.gg..",
  "..bb..gg..bb..",
  ".bb...gg...bb.",
  ".bb...gg...bb.",
]

const HERO_PAL: Palette = {
  b: "#08030f",
  w: "#ffd23f",
  k: "#08030f",
  r: "#ff2e88",
  g: "#29e7ff",
  h: "#9b5cff",
}

const GHOST: string[] = [
  "...cccccc...",
  ".cccccccccc.",
  ".cwwccwwccc.",
  ".cwkccwkccc.",
  "cccccccccccc",
  "cccccccccccc",
  "cccccccccccc",
  "cccccccccccc",
  "cccccccccccc",
  "c.cc.cc.cc.c",
  "..c..c..c...",
]

const GHOST_PAL: Palette = {
  c: "#ff2e88",
  w: "#fdf6e3",
  k: "#08030f",
}

const COIN: string[] = [
  "..gggg..",
  ".gyyyyg.",
  "gyyggyyg",
  "gygwgyyg",
  "gygggyyg",
  "gyyggyyg",
  ".gyyyyg.",
  "..gggg..",
]

const COIN_PAL: Palette = {
  g: "#08030f",
  y: "#ffd23f",
  w: "#fff7cc",
}

const HEART: string[] = [
  ".kk..kk.",
  "kwwkkwwk",
  "kwrrrrwk",
  "kwrrrrrk",
  ".krrrrk.",
  "..krrk..",
  "...kk...",
]
const HEART_PAL: Palette = {
  k: "#08030f",
  r: "#ff3b3b",
  w: "#ff9aa8",
}

const STAR: string[] = [
  "...kk...",
  "...gg...",
  ".kkggkk.",
  "kggggggk",
  ".kggggk.",
  "..kggk..",
  ".kg..gk.",
  "kk....kk",
]
const STAR_PAL: Palette = {
  k: "#08030f",
  g: "#b6ff3b",
}

const MUSHROOM: string[] = [
  "..kkkkkk..",
  ".krrwwrrk.",
  "krrwwwwrrk",
  "krwwrrwwrk",
  "krrwwwwrrk",
  ".kwwwwwwk.",
  "kwwkkkkwwk",
  "kwwkwwkwwk",
  "kwwkkkkwwk",
  ".kkwwwwkk.",
]
const MUSHROOM_PAL: Palette = {
  k: "#08030f",
  r: "#ff2e88",
  w: "#fdf6e3",
}

export const SPRITES = {
  hero: { grid: HERO, palette: HERO_PAL },
  ghost: { grid: GHOST, palette: GHOST_PAL },
  coin: { grid: COIN, palette: COIN_PAL },
  heart: { grid: HEART, palette: HEART_PAL },
  star: { grid: STAR, palette: STAR_PAL },
  mushroom: { grid: MUSHROOM, palette: MUSHROOM_PAL },
} as const

export type SpriteName = keyof typeof SPRITES

export function PixelSprite({
  name,
  size = 8,
  className,
  title,
}: {
  name: SpriteName
  size?: number
  className?: string
  title?: string
}) {
  const { grid, palette } = SPRITES[name]
  const cols = useMemo(() => Math.max(...grid.map((r) => r.length)), [grid])
  const rows = grid.length

  return (
    <svg
      role="img"
      aria-label={title ?? name}
      viewBox={`0 0 ${cols} ${rows}`}
      width={cols * size}
      height={rows * size}
      shapeRendering="crispEdges"
      className={className}
      style={{ imageRendering: "pixelated" }}
    >
      {title ? <title>{title}</title> : null}
      {grid.flatMap((row, y) =>
        row.split("").map((ch, x) => {
          const fill = palette[ch]
          if (!fill) return null
          return <rect key={`${x}-${y}`} x={x} y={y} width={1.02} height={1.02} fill={fill} />
        })
      )}
    </svg>
  )
}
