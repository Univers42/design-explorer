import {
  Film,
  Gauge,
  Layers,
  Sparkles,
  Type,
  Wand2,
} from "lucide-react"

export const NAV_LINKS = [
  { label: "Engine", href: "#engine" },
  { label: "Reel", href: "#reel" },
  { label: "Workflow", href: "#workflow" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
]

export const MARQUEE = [
  "MOTION",
  "CINEMA",
  "KINETIC TYPE",
  "FRAME PERFECT",
  "SCENE GRADE",
  "RENDER",
  "AXENTRA",
]

export const FEATURES = [
  {
    icon: Type,
    title: "Kinetic Typesetting",
    body: "Letters that arrive, morph and exit on a beat. Variable-font morphing, split reveals and steps() typing — all keyframed to your edit.",
  },
  {
    icon: Film,
    title: "Scene-Grade Color",
    body: "Cinematic LUT stacks and HDR-aware tone curves bake straight into the render. Teal-orange to deep-night in one click.",
  },
  {
    icon: Gauge,
    title: "Real-Time Engine",
    body: "GPU timeline that scrubs at 60fps. No proxies, no waiting — every frame is the final frame.",
  },
  {
    icon: Layers,
    title: "Composable Layers",
    body: "Stack type, masks, particles and footage on a node graph. Reuse any layer as a kinetic preset across projects.",
  },
  {
    icon: Wand2,
    title: "Auto-Choreography",
    body: "Drop a script, get a storyboard. The motion engine choreographs entrances, holds and exits to your VO automatically.",
  },
  {
    icon: Sparkles,
    title: "One-Click Export",
    body: "ProRes, H.265, lossless PNG sequences or share links. Same-origin renders, frame-accurate, every time.",
  },
]

export const STEPS = [
  {
    no: "01",
    title: "Script the beat",
    body: "Type your headline. AXENTRA splits it into kinetic units and snaps each to a tempo grid.",
  },
  {
    no: "02",
    title: "Direct the motion",
    body: "Pick an entrance — reveal, scramble, morph or sweep. Tune easing on a live curve editor.",
  },
  {
    no: "03",
    title: "Grade the frame",
    body: "Apply a cinematic LUT, dial vignette and grain, layer particles and lens flares.",
  },
  {
    no: "04",
    title: "Render & ship",
    body: "Hit render. Frame-perfect output in seconds, ready to drop on any timeline.",
  },
]

export const STATS = [
  { value: "60", suffix: "fps", label: "Real-time scrub" },
  { value: "4", suffix: "K", label: "Native render" },
  { value: "120", suffix: "+", label: "Kinetic presets" },
  { value: "8", suffix: "s", label: "Avg. export" },
]

export const PRICING = [
  {
    name: "Solo",
    price: "0",
    period: "/forever",
    blurb: "For the lone director.",
    features: [
      "1080p renders",
      "20 kinetic presets",
      "Watermarked exports",
      "Community LUT pack",
    ],
    cta: "Start free",
    featured: false,
  },
  {
    name: "Studio",
    price: "29",
    period: "/mo",
    blurb: "For the working motion team.",
    features: [
      "4K cinematic renders",
      "All 120+ kinetic presets",
      "No watermark",
      "Auto-choreography engine",
      "Priority GPU queue",
    ],
    cta: "Go Studio",
    featured: true,
  },
  {
    name: "Scale",
    price: "99",
    period: "/mo",
    blurb: "For agencies shipping daily.",
    features: [
      "Everything in Studio",
      "Team brand kits",
      "Custom LUT pipelines",
      "API + render farm",
      "Dedicated support",
    ],
    cta: "Talk to us",
    featured: false,
  },
]

export const FAQ = [
  {
    q: "Is the type really animated, or just a preset?",
    a: "Every glyph is a live, keyframable object. You direct entrances, holds and exits per-letter, per-word or per-line — then export the exact motion you authored.",
  },
  {
    q: "What formats can I export?",
    a: "ProRes 4444, H.265/H.264, lossless PNG sequences and shareable web links. All renders are frame-accurate and color-managed.",
  },
  {
    q: "Do I need a powerful machine?",
    a: "No. The engine renders on our GPU cloud. Your browser only drives the timeline — the heavy lifting happens server-side.",
  },
  {
    q: "Does it respect reduced-motion for accessibility?",
    a: "Yes. The product UI honours prefers-reduced-motion, and exported pieces ship with a static poster frame fallback you can toggle on.",
  },
  {
    q: "Can I bring my own fonts and LUTs?",
    a: "On Studio and Scale you can upload variable fonts and custom LUT stacks, then save them as reusable kinetic presets.",
  },
]
