export type NavLink = { label: string; href: string }

export const NAV_LINKS: NavLink[] = [
  { label: "About", href: "#about" },
  { label: "Price", href: "#pricing" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
]

/* Marquee preview frames — fetched from motionsites.ai (verified 200). */
export const MARQUEE_TOP: string[] = [
  "https://motionsites.ai/assets/hero-space-voyage-preview-eECLH3Yc.gif",
  "https://motionsites.ai/assets/hero-codenest-preview-Cgppc2qV.gif",
  "https://motionsites.ai/assets/hero-vex-ventures-preview-BczMFIiw.gif",
  "https://motionsites.ai/assets/hero-stellar-ai-v2-preview-DjvxjG3C.gif",
  "https://motionsites.ai/assets/hero-asme-preview-B_nGDnTP.gif",
  "https://motionsites.ai/assets/hero-transform-data-preview-Cx5OU29N.gif",
  "https://motionsites.ai/assets/hero-vitara-preview-Cjz2QYyU.gif",
  "https://motionsites.ai/assets/hero-terra-preview-BFjrCr7T.gif",
  "https://motionsites.ai/assets/hero-skyelite-preview-DHaZIgUv.gif",
  "https://motionsites.ai/assets/hero-aethera-preview-DknSlcTa.gif",
  "https://motionsites.ai/assets/hero-designpro-preview-D8c5_een.gif",
]

export const MARQUEE_BOTTOM: string[] = [
  "https://motionsites.ai/assets/hero-stellar-ai-preview-D3HL6bw1.gif",
  "https://motionsites.ai/assets/hero-xportfolio-preview-D4A8maiC.gif",
  "https://motionsites.ai/assets/hero-orbit-web3-preview-BXt4OttD.gif",
  "https://motionsites.ai/assets/hero-nexora-preview-cx5HmUgo.gif",
  "https://motionsites.ai/assets/hero-evr-ventures-preview-DZxeVFEX.gif",
  "https://motionsites.ai/assets/hero-planet-orbit-preview-DWAP8Z1P.gif",
  "https://motionsites.ai/assets/hero-vitara-preview-Cjz2QYyU.gif",
  "https://motionsites.ai/assets/hero-terra-preview-BFjrCr7T.gif",
  "https://motionsites.ai/assets/hero-aethera-preview-DknSlcTa.gif",
  "https://motionsites.ai/assets/hero-codenest-preview-Cgppc2qV.gif",
]

/* Material finishes for the 3D product viewer (material switcher). */
export type Material = {
  id: string
  name: string
  swatch: string
  /* gradient applied to the spinning prism faces */
  face: string
  edge: string
}

export const MATERIALS: Material[] = [
  {
    id: "chrome",
    name: "Brushed Chrome",
    swatch: "linear-gradient(135deg,#646973,#bbccd7)",
    face: "linear-gradient(160deg,#2b2e33 0%,#7e8893 45%,#d7e2ea 70%,#5a606a 100%)",
    edge: "#bbccd7",
  },
  {
    id: "obsidian",
    name: "Obsidian Matte",
    swatch: "linear-gradient(135deg,#141518,#2b2e33)",
    face: "linear-gradient(160deg,#0c0c0e 0%,#1a1c20 55%,#33373d 100%)",
    edge: "#4a4e55",
  },
  {
    id: "ice",
    name: "Frosted Ice",
    swatch: "linear-gradient(135deg,#9fc6dd,#e9f3fa)",
    face: "linear-gradient(160deg,#3a4a55 0%,#7ea6bd 50%,#dff0fa 100%)",
    edge: "#cfe6f3",
  },
  {
    id: "copper",
    name: "Liquid Copper",
    swatch: "linear-gradient(135deg,#7a4a32,#e9a87a)",
    face: "linear-gradient(160deg,#3a2417 0%,#9c6442 50%,#f0bd96 100%)",
    edge: "#e9a87a",
  },
]

export type Hotspot = {
  id: string
  /* % position on the stage */
  x: number
  y: number
  title: string
  body: string
}

export const HOTSPOTS: Hotspot[] = [
  {
    id: "topology",
    x: 30,
    y: 26,
    title: "Clean topology",
    body: "Quad-based meshes that subdivide without artefacts — game-ready or render-ready.",
  },
  {
    id: "material",
    x: 72,
    y: 44,
    title: "PBR materials",
    body: "Physically-based finishes authored in Substance, tuned for real-time lighting.",
  },
  {
    id: "light",
    x: 44,
    y: 74,
    title: "Studio lighting",
    body: "A three-point HDRI rig that flatters every angle of the orbit.",
  },
]

export type Service = {
  id: string
  index: string
  title: string
  desc: string
  tags: string[]
}

export const SERVICES: Service[] = [
  {
    id: "modeling",
    index: "01",
    title: "Product Modeling",
    desc: "Hero-grade hard-surface models built for spin, zoom and AR — every chamfer intentional.",
    tags: ["Hard surface", "Subdivision", "Game-ready"],
  },
  {
    id: "look",
    index: "02",
    title: "Look Development",
    desc: "PBR materials, HDRI lighting and lens choices that turn a model into a campaign image.",
    tags: ["PBR", "HDRI", "Color"],
  },
  {
    id: "motion",
    index: "03",
    title: "Realtime & AR",
    desc: "Configurators and AR previews — drag to rotate, switch finishes, place it in the room.",
    tags: ["WebGL", "AR", "Configurator"],
  },
  {
    id: "render",
    index: "04",
    title: "Cinematic Render",
    desc: "Frame-perfect stills and looping turntables, graded to sit on any launch page.",
    tags: ["Turntable", "Grade", "Loop"],
  },
]

export type Project = {
  id: string
  name: string
  kind: string
  year: string
  blurb: string
  /* gradient cover used as a faux 3D render thumbnail */
  cover: string
}

export const PROJECTS: Project[] = [
  {
    id: "halo",
    name: "Halo One",
    kind: "Wearable · Configurator",
    year: "2026",
    blurb: "A 360° configurator for a titanium smart-ring, six finishes, instant AR try-on.",
    cover: "linear-gradient(150deg,#1a1c20 0%,#3b4048 40%,#bbccd7 120%)",
  },
  {
    id: "orbit",
    name: "Orbit Speaker",
    kind: "Audio · Turntable",
    year: "2025",
    blurb: "Floating turntable render of a levitating speaker for a Kickstarter launch film.",
    cover: "linear-gradient(150deg,#15171b 0%,#2a4a55 45%,#9fc6dd 130%)",
  },
  {
    id: "forge",
    name: "Forge EV",
    kind: "Automotive · Realtime",
    year: "2025",
    blurb: "Realtime exterior visualiser — paint, wheels and lighting swap in under a second.",
    cover: "linear-gradient(150deg,#1a120c 0%,#5a3320 45%,#e9a87a 130%)",
  },
  {
    id: "atlas",
    name: "Atlas Console",
    kind: "Hardware · Render",
    year: "2024",
    blurb: "Hero stills for a modular dev console — clean topology, brushed-metal grade.",
    cover: "linear-gradient(150deg,#141518 0%,#33373d 50%,#7e8893 130%)",
  },
]

export type Plan = {
  id: string
  name: string
  price: string
  cadence: string
  blurb: string
  features: string[]
  featured?: boolean
}

export const PLANS: Plan[] = [
  {
    id: "still",
    name: "Single Asset",
    price: "$1.2k",
    cadence: "per model",
    blurb: "One hero product, modeled, textured and rendered from your brief.",
    features: ["1 product model", "2 finishes", "4 hero stills", "1 revision round"],
  },
  {
    id: "preview",
    name: "Interactive Preview",
    price: "$3.8k",
    cadence: "per launch",
    blurb: "The full 3D Product Preview — drag-to-spin viewer, material switcher, AR.",
    features: [
      "Web 3D viewer (drag + zoom)",
      "Up to 6 swappable finishes",
      "Hotspot annotations",
      "AR quick-look export",
      "2 revision rounds",
    ],
    featured: true,
  },
  {
    id: "retainer",
    name: "Studio Retainer",
    price: "$6k",
    cadence: "per month",
    blurb: "An embedded 3D creator for your product team — always shipping.",
    features: ["Unlimited briefs in queue", "Realtime configurators", "Turntable films", "Priority delivery"],
  },
]

export type Stat = { value: string; label: string }

export const STATS: Stat[] = [
  { value: "120+", label: "products shipped" },
  { value: "8 yrs", label: "behind the lens" },
  { value: "40M", label: "render frames" },
  { value: "12", label: "design awards" },
]
