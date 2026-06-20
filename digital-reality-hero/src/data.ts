import {
  Sparkles,
  Layers,
  Wand2,
  ShieldCheck,
  Gauge,
  Boxes,
} from "lucide-react"

export const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "Showcase", href: "#showcase" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
]

export const FEATURES = [
  {
    icon: Wand2,
    title: "From nothing to everything",
    body: "Sketch a feeling and watch Nimbus extrude it into a living digital reality — soft, tactile, ready to ship.",
    tint: "#5b7cfa",
  },
  {
    icon: Layers,
    title: "Layered by feel",
    body: "Every surface is built from real depth: highlights, shadows and pressure that respond to the way humans actually touch.",
    tint: "#9b7cff",
  },
  {
    icon: Gauge,
    title: "Calm performance",
    body: "200–300ms motion, no jank. Worlds that feel instant yet never rushed — engineered for focus, not noise.",
    tint: "#34c79a",
  },
  {
    icon: ShieldCheck,
    title: "Accessible by default",
    body: "WCAG AA+ contrast, visible focus and reduced-motion support baked into the soft system — beauty that includes everyone.",
    tint: "#f368a6",
  },
  {
    icon: Boxes,
    title: "Composable spaces",
    body: "Snap rooms, scenes and flows together like soft blocks. Rearrange your reality without breaking a single shadow.",
    tint: "#3f5fe0",
  },
  {
    icon: Sparkles,
    title: "Living detail",
    body: "Subtle float, gentle press, breathing gradients — micro-life that makes a screen feel like a place you can rest.",
    tint: "#f0a93b",
  },
]

export const STEPS = [
  {
    n: "01",
    title: "Shape it",
    body: "Drop in an idea, a mood or a moodboard. Nimbus molds it into soft, pressable building blocks.",
  },
  {
    n: "02",
    title: "Sculpt it",
    body: "Push, pull and layer depth in real time. Light and shadow follow your hand across the surface.",
  },
  {
    n: "03",
    title: "Send it",
    body: "Publish your digital reality to any screen — same soft feel, edge to edge, instantly live.",
  },
]

export const STATS = [
  { value: "AA+", label: "Contrast, everywhere" },
  { value: "240ms", label: "Signature motion" },
  { value: "38k", label: "Realities shipped" },
  { value: "0", label: "Hard edges" },
]

export const PRICING = [
  {
    name: "Sketch",
    price: "0",
    cadence: "forever",
    blurb: "For shaping your first soft world.",
    features: ["1 living space", "Soft UI component kit", "Community presets", "Reduced-motion support"],
    cta: "Start free",
    featured: false,
  },
  {
    name: "Studio",
    price: "24",
    cadence: "/mo",
    blurb: "For makers who ship realities weekly.",
    features: [
      "Unlimited spaces",
      "Depth & shadow engine",
      "Video & motion scenes",
      "Custom pastel themes",
      "Priority soft support",
    ],
    cta: "Choose Studio",
    featured: true,
  },
  {
    name: "Atelier",
    price: "79",
    cadence: "/mo",
    blurb: "For teams sculpting at scale.",
    features: ["Everything in Studio", "Team workspaces", "Brand depth tokens", "SSO & roles", "SLA & onboarding"],
    cta: "Talk to us",
    featured: false,
  },
]

export const FAQS = [
  {
    q: "What exactly is a “digital reality”?",
    a: "Any immersive surface you build with Nimbus — a landing page, an app, an installation. We give it real depth, soft motion and a tactile feel so it reads as a place, not just a screen.",
  },
  {
    q: "Is Soft UI accessible?",
    a: "Yes. This is evolved neumorphism: we keep the softness but raise contrast to WCAG AA+, add visible focus rings and honour prefers-reduced-motion throughout.",
  },
  {
    q: "Can I use my own video and assets?",
    a: "Absolutely. The hero you see here streams a self-hosted clip behind a soft frame with an animated gradient fallback — bring any media and it inherits the same soft treatment.",
  },
  {
    q: "Do I need to code?",
    a: "No. Sculpt visually with soft blocks, then export clean React + Tailwind when you're ready. Designers and engineers share the same surface.",
  },
  {
    q: "Will it feel slow with all those shadows?",
    a: "No. Shadows are GPU-friendly box-shadows, motion is capped at 200–300ms and everything is tuned for calm, instant interaction.",
  },
]
