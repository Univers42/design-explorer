import { Monitor, Palette, Zap } from "lucide-react"
import type { LucideIcon } from "lucide-react"

export type Chapter = {
  id: string
  index: string
  kicker: string
  title: string
  icon: LucideIcon
  gradient: string
  ink: string
  /** the short card description (from the product spec) */
  card: string
  /** the longer narrative prose for the chapter */
  story: string
  /** small proof points that texture the chapter */
  beats: { label: string; value: string }[]
}

export const chapters: Chapter[] = [
  {
    id: "hardware",
    index: "01",
    kicker: "Chapter One — The Foundation",
    title: "Hardware",
    icon: Monitor,
    gradient: "linear-gradient(137deg, #FF3D77 0%, #FFB1CE 45%, #FF9D3C 100%)",
    ink: "ink-warm",
    card: "My entire desktop setup is built for power. It is silent, durable, and holds my focus.",
    story:
      "Every story needs a place to begin. Mine starts at the desk — a machine built for power, tuned to vanish. It runs silent so the only sound left in the room is the work. When the lights drop low, the screen becomes the first source of glow.",
    beats: [
      { label: "Acoustics", value: "23 dB" },
      { label: "Uptime", value: "729 days" },
      { label: "Cores", value: "16" },
    ],
  },
  {
    id: "studio",
    index: "02",
    kicker: "Chapter Two — The Craft",
    title: "Studio",
    icon: Palette,
    gradient: "linear-gradient(137deg, #FFFFFF 0%, #7DD3FC 45%, #06B6D4 100%)",
    ink: "ink-cool",
    card: "Studio is where I define every single pixel. It is the hub for each canvas I deliver.",
    story:
      "From foundation, the story turns to craft. The Studio is where intention becomes pixels — where every gradient, every margin, every shade of light is decided on purpose. It is the cool, focused middle of the journey, the hub through which every canvas I deliver must pass.",
    beats: [
      { label: "Canvases", value: "1,240" },
      { label: "Precision", value: "1px" },
      { label: "Palettes", value: "∞" },
    ],
  },
  {
    id: "motion",
    index: "03",
    kicker: "Chapter Three — The Spark",
    title: "Motion",
    icon: Zap,
    gradient: "linear-gradient(137deg, #4361EE 0%, #E0AEFF 45%, #F72585 100%)",
    ink: "ink-volt",
    card: "I use Motion to build lively prototypes, bridging the gap between views and code.",
    story:
      "Every great story ends in movement. Motion is the spark — the moment a static idea finally breathes. I prototype in it to bridge the gap between a flat view and living code, until the interface feels less like a tool and more like a moment you remember.",
    beats: [
      { label: "Prototypes", value: "380+" },
      { label: "Frame rate", value: "120 fps" },
      { label: "Latency", value: "8 ms" },
    ],
  },
]

export const navLinks = [
  { label: "Prologue", href: "#prologue" },
  { label: "Chapters", href: "#chapters" },
  { label: "The Setup", href: "#setup" },
  { label: "Epilogue", href: "#epilogue" },
]
