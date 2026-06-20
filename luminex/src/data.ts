export const logos = [
  "Northwind",
  "Pixel & Co",
  "Lumière",
  "Studio Nine",
  "Halcyon",
  "Vantage",
]

export type Shot = { title: string; tag: string; gradient: [string, string] }
export const shots: Shot[] = [
  { title: "Neon Tokyo", tag: "Cinematic", gradient: ["#ec4899", "#3b82f6"] },
  { title: "Coastal Dawn", tag: "Aerial", gradient: ["#0ea5e9", "#6366f1"] },
  { title: "Product Reveal", tag: "Studio", gradient: ["#f472b6", "#a855f7"] },
  { title: "Desert Run", tag: "Action", gradient: ["#fb7185", "#f59e0b"] },
  { title: "Liquid Ink", tag: "Abstract", gradient: ["#22d3ee", "#3b82f6"] },
  { title: "Midnight Drive", tag: "Narrative", gradient: ["#8b5cf6", "#ec4899"] },
]

export type Tier = {
  name: string
  blurb: string
  monthly: number
  yearly: number
  featured?: boolean
  perks: string[]
}
export const tiers: Tier[] = [
  {
    name: "Creator",
    blurb: "For solo makers and side projects.",
    monthly: 19,
    yearly: 190,
    perks: [
      "120 render credits / mo",
      "1080p exports",
      "Timeline editor",
      "30+ style presets",
    ],
  },
  {
    name: "Studio",
    blurb: "For teams shipping video weekly.",
    monthly: 59,
    yearly: 590,
    featured: true,
    perks: [
      "600 render credits / mo",
      "4K exports, no watermark",
      "Brand kit & shared presets",
      "Real-time collaboration",
      "Priority GPU queue",
    ],
  },
  {
    name: "Enterprise",
    blurb: "For studios and agencies at scale.",
    monthly: 0,
    yearly: 0,
    perks: [
      "Unlimited seats",
      "Custom-trained styles",
      "SSO & audit logs",
      "API & render pipeline",
      "Dedicated support",
    ],
  },
]

export type Faq = { q: string; a: string }
export const faqs: Faq[] = [
  {
    q: "How does generation actually work?",
    a: "Describe a shot in plain language — camera, lighting, motion, style — and Luminex renders it in seconds. Refine on a timeline, swap styles, and extend or re-cut without starting over.",
  },
  {
    q: "Can I use the videos commercially?",
    a: "Yes. On Studio and Enterprise plans every render is yours to use commercially, watermark-free, with full usage rights.",
  },
  {
    q: "What resolution can I export?",
    a: "Creator exports up to 1080p; Studio and Enterprise export up to 4K with high-bitrate codecs suitable for broadcast and ads.",
  },
  {
    q: "Do you train on my footage?",
    a: "Never without explicit opt-in. Your projects and uploads are private, and Enterprise can run with zero data retention.",
  },
  {
    q: "Is there a free trial?",
    a: "Every plan starts with a 7-day trial including render credits — no card required to explore the studio.",
  },
]
