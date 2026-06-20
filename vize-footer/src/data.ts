import {
  Brush,
  Layers,
  Wand2,
  Frame,
  Cloud,
  Gauge,
} from "lucide-react"

export const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "Showcase", href: "#showcase" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
]

export const STATS = [
  { value: "2.4M", label: "creators on Vize" },
  { value: "180+", label: "soft-touch tools" },
  { value: "60fps", label: "tactile canvas" },
  { value: "4.9★", label: "studio rating" },
]

export const FEATURES = [
  {
    icon: Brush,
    title: "Tactile canvas",
    body: "Every brush, node and handle responds with soft physical feedback. Pressing in feels like pressing in.",
  },
  {
    icon: Layers,
    title: "Soft layers",
    body: "Layers stack as raised clay plates. Drag, nest and merge with depth you can read at a glance.",
  },
  {
    icon: Wand2,
    title: "Calm AI assist",
    body: "Generate, extend and clean up without breaking your flow. The assistant whispers, it never shouts.",
  },
  {
    icon: Frame,
    title: "Pixel-true export",
    body: "Ship SVG, PNG, MP4 and Lottie from one panel. Color-managed, retina-sharp, never a surprise.",
  },
  {
    icon: Cloud,
    title: "Quiet sync",
    body: "Versioned cloud that just works. Pick up on any device exactly where your hands left off.",
  },
  {
    icon: Gauge,
    title: "Effortless speed",
    body: "A GPU canvas tuned for stillness. Buttery at 60fps even with a hundred soft layers.",
  },
]

export const SHOWCASE = [
  { tag: "Branding", title: "Lull — wellness identity", meta: "12 boards" },
  { tag: "Motion", title: "Hush · launch reel", meta: "0:48" },
  { tag: "Product", title: "Pebble OS dashboard", meta: "34 frames" },
  { tag: "Type", title: "Clay Display specimen", meta: "9 weights" },
]

export const PLANS = [
  {
    name: "Soft",
    price: "$0",
    cadence: "forever",
    blurb: "For solo makers feeling things out.",
    features: ["3 projects", "Tactile canvas", "Community presets", "PNG / SVG export"],
    cta: "Start free",
    featured: false,
  },
  {
    name: "Studio",
    price: "$18",
    cadence: "/ month",
    blurb: "The full soft-touch suite for working designers.",
    features: [
      "Unlimited projects",
      "Calm AI assist",
      "Quiet cloud sync",
      "MP4 / Lottie export",
      "Priority rendering",
    ],
    cta: "Go Studio",
    featured: true,
  },
  {
    name: "Atelier",
    price: "$49",
    cadence: "/ seat",
    blurb: "Shared surfaces for whole teams.",
    features: ["Everything in Studio", "Shared libraries", "Roles & review", "SSO & audit log"],
    cta: "Talk to us",
    featured: false,
  },
]

export const FAQS = [
  {
    q: "What makes Vize different?",
    a: "Vize is built around feel. The whole interface is one calm clay surface where depth — not color — guides you. Tools rise when ready and sink when pressed, so the software disappears and the work stays front of mind.",
  },
  {
    q: "Does the soft UI stay accessible?",
    a: "Yes. Text always clears WCAG AA contrast, every control has a loud focus ring, and full keyboard navigation ships by default. Softness is a finish, never a barrier.",
  },
  {
    q: "Can I work offline?",
    a: "Absolutely. The canvas runs fully local and quietly syncs the moment you reconnect. Your hands never wait on the network.",
  },
  {
    q: "Which formats can I export?",
    a: "PNG, SVG and PDF on every plan; MP4 and Lottie from Studio up. Everything is color-managed and retina-sharp out of the box.",
  },
  {
    q: "Is there a team plan?",
    a: "Atelier gives you shared libraries, roles, review flows, SSO and an audit log — the same soft surface, now collaborative.",
  },
]

export const FOOTER_COLUMNS = [
  {
    heading: "Product",
    links: ["Canvas", "Layers", "AI Assist", "Export", "What's new"],
  },
  {
    heading: "Resources",
    links: ["Docs", "Tutorials", "Community", "Presets", "Status"],
  },
  {
    heading: "Company",
    links: ["About", "Careers", "Press", "Contact", "Privacy"],
  },
]
