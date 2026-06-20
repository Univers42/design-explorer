import {
  Soup,
  Shirt,
  Zap,
  ShieldCheck,
  Layers,
  Sparkles,
  Gauge,
  Compass,
  type LucideIcon,
} from "lucide-react"

export const MASTHEAD = {
  name: "THE DISPATCH",
  edition: "Vol. VII",
  issue: "No. 204",
  dateline: "SATURDAY EDITION",
  tagline: "Benefits & Features, set in print.",
}

export const NAV = [
  { label: "The Benefit", href: "#benefit" },
  { label: "Features", href: "#features" },
  { label: "Dispatch", href: "#feature-story" },
  { label: "Plans", href: "#plans" },
  { label: "Letters", href: "#letters" },
] as const

/* Left-column pills from the spec */
export const PILLS: { icon: LucideIcon; label: string }[] = [
  { icon: Soup, label: "Eating After the Game" },
  { icon: Shirt, label: "Game Jersey" },
]

/* Accordion tabs from the spec */
export const TABS: { id: string; title: string; body: string }[] = [
  {
    id: "connections",
    title: "Connections",
    body: "Built to connect — with people, purpose, and the momentum that moves you forward.",
  },
  {
    id: "sport-package",
    title: "Sport Pacakge",
    body: "A comprehensive collection of sporting goods, tailored for maximum performance and everyday agility.",
  },
]

/* Feature columns — the editorial "departments" grid */
export const FEATURES: {
  no: string
  icon: LucideIcon
  kicker: string
  title: string
  body: string
}[] = [
  {
    no: "01",
    icon: Zap,
    kicker: "Velocity",
    title: "Fast by default",
    body: "Smart features designed to move with you — fast, flexible, and built for everyday action. No waiting on the warm-up.",
  },
  {
    no: "02",
    icon: ShieldCheck,
    kicker: "Assurance",
    title: "Quietly secure",
    body: "Bank-grade protection sits beneath every play. You never see it work; you only notice nothing ever breaks.",
  },
  {
    no: "03",
    icon: Layers,
    kicker: "Modularity",
    title: "Stacks to fit",
    body: "Compose the kit you actually need. Each module clips into the next, so the system grows the way you do.",
  },
  {
    no: "04",
    icon: Gauge,
    kicker: "Performance",
    title: "Precision play",
    body: "Tuned for the long season. Visionary instrumentation keeps every metric honest and every margin tight.",
  },
  {
    no: "05",
    icon: Compass,
    kicker: "Direction",
    title: "Always oriented",
    body: "Wayfinding that keeps the team pointed forward, with momentum that compounds rather than scatters.",
  },
  {
    no: "06",
    icon: Sparkles,
    kicker: "Craft",
    title: "Finished with care",
    body: "Detail is the difference. Every edge is dressed, every transition considered — built for everyday agility.",
  },
]

export const PLANS: {
  name: string
  price: string
  cadence: string
  blurb: string
  features: string[]
  featured?: boolean
}[] = [
  {
    name: "The Subscriber",
    price: "$0",
    cadence: "/ forever",
    blurb: "Read the dispatch. Get moving.",
    features: ["Core feature set", "Weekly column digest", "Community letters"],
  },
  {
    name: "The Editor",
    price: "$24",
    cadence: "/ month",
    blurb: "For teams who file daily.",
    features: [
      "Everything in Subscriber",
      "Full feature grid",
      "Priority desk support",
      "Visionary analytics",
    ],
    featured: true,
  },
  {
    name: "The Publisher",
    price: "$89",
    cadence: "/ month",
    blurb: "The full press, at scale.",
    features: [
      "Everything in Editor",
      "Unlimited seats",
      "Dedicated correspondent",
      "Custom integrations",
    ],
  },
]

export const FACTS: { value: string; label: string }[] = [
  { value: "1997", label: "Established" },
  { value: "150+", label: "Editions filed" },
  { value: "12", label: "Column grid" },
  { value: "0", label: "Broken players" },
]
