import {
  Boxes,
  Network,
  ShieldCheck,
  Cpu,
  GitBranch,
  Globe2,
  type LucideIcon,
} from "lucide-react"

export const NAV_LINKS = [
  { label: "Products", href: "#products" },
  { label: "Platform", href: "#platform" },
  { label: "Index", href: "#index" },
  { label: "Docs", href: "#faq" },
] as const

/* Brand wordmarks for the marquee — rendered as text so they stay
   self-contained (no external SVG fetches), in true Swiss type style. */
export const LOGOS = [
  "PROCURE",
  "SHOPIFY",
  "BLENDER",
  "FIGMA",
  "SPOTIFY",
  "LOTTIELAB",
  "GOOGLE CLOUD",
  "BING",
] as const

export type Feature = {
  no: string
  icon: LucideIcon
  title: string
  body: string
}

export const FEATURES: Feature[] = [
  {
    no: "01",
    icon: Boxes,
    title: "Modular products",
    body: "A composable suite of primitives — wallets, identity, settlement — assembled into the products your roadmap actually needs.",
  },
  {
    no: "02",
    icon: Network,
    title: "Ecosystem fabric",
    body: "Shared rails connect builders, enterprises and communities, so liquidity and data flow without re-platforming.",
  },
  {
    no: "03",
    icon: ShieldCheck,
    title: "Verifiable trust",
    body: "Cryptographic guarantees and audited contracts replace blind faith. Every state transition is provable.",
  },
  {
    no: "04",
    icon: Cpu,
    title: "Edge throughput",
    body: "Sub-second finality at planetary scale. The infrastructure disappears so the experience stays instant.",
  },
  {
    no: "05",
    icon: GitBranch,
    title: "Open standards",
    body: "No lock-in. Interfaces are documented, versioned and forkable. The protocol belongs to its users.",
  },
  {
    no: "06",
    icon: Globe2,
    title: "Borderless reach",
    body: "One foundation, every jurisdiction. Compliance, currency and locale handled as configuration, not rewrites.",
  },
]

export type Stat = { value: string; label: string }

export const STATS: Stat[] = [
  { value: "1.4B+", label: "Transactions settled" },
  { value: "182", label: "Countries reached" },
  { value: "99.99%", label: "Network uptime" },
  { value: "<400ms", label: "Median finality" },
]

export type Plan = {
  name: string
  price: string
  cadence: string
  summary: string
  features: string[]
  featured?: boolean
}

export const PLANS: Plan[] = [
  {
    name: "Builder",
    price: "$0",
    cadence: "/ forever",
    summary: "For independent builders and early prototypes.",
    features: [
      "10k requests / month",
      "Core SDK + sandbox",
      "Community support",
      "Open standard access",
    ],
  },
  {
    name: "Scale",
    price: "$420",
    cadence: "/ month",
    summary: "For teams shipping production ecosystems.",
    features: [
      "Unlimited requests",
      "Dedicated rails + edge",
      "99.99% uptime SLA",
      "Priority engineering",
      "Audit + compliance kit",
    ],
    featured: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    cadence: "/ annual",
    summary: "For institutions laying long-term foundations.",
    features: [
      "Private deployment",
      "Custom settlement logic",
      "Named architects",
      "On-site onboarding",
    ],
  },
]

export type Faq = { q: string; a: string }

export const FAQS: Faq[] = [
  {
    q: "What exactly is the Digital Epoch foundation?",
    a: "A set of open products and shared infrastructure for building a decentralized web — settlement, identity, and data rails that enterprises, builders and communities use together.",
  },
  {
    q: "Do I need blockchain expertise to start?",
    a: "No. The SDK abstracts the protocol behind familiar interfaces. You ship features; the foundation handles consensus, finality and verification underneath.",
  },
  {
    q: "How is data kept verifiable yet private?",
    a: "Every state transition is cryptographically provable, while sensitive payloads stay encrypted client-side. You prove correctness without exposing contents.",
  },
  {
    q: "Can I migrate off later?",
    a: "Yes. Interfaces are open, versioned and forkable. There is no proprietary lock-in — the protocol is designed to belong to its users.",
  },
  {
    q: "What support comes with a paid plan?",
    a: "Scale includes a 99.99% uptime SLA and priority engineering. Enterprise adds named architects, private deployment and on-site onboarding.",
  },
]
