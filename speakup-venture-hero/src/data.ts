import {
  Gamepad2,
  Rocket,
  Swords,
  Trophy,
  Sparkles,
  Cpu,
  type LucideIcon,
} from "lucide-react"

export const NAV_LINKS = [
  { label: "Projects", href: "#projects" },
  { label: "The Team", href: "#team" },
  { label: "Products", href: "#products" },
  { label: "Our Story", href: "#story" },
  { label: "Say Hello!", href: "#contact" },
]

export const MARQUEE_ITEMS = [
  "CRAFTING THE IMPROBABLE",
  "PLAYER 1 READY",
  "INSERT VISION",
  "GAME ON",
  "BUILD. SHIP. REPEAT.",
  "★ HIGH SCORE: YOUR IDEA ★",
]

export type Feature = {
  icon: LucideIcon
  title: string
  body: string
  tone: "coin" | "magenta" | "cyan" | "slime" | "red" | "blue"
}

export const FEATURES: Feature[] = [
  {
    icon: Rocket,
    title: "Launch Quests",
    body: "From zero to live build. We sprint your boldest digital ventures from concept to shipped product.",
    tone: "red",
  },
  {
    icon: Cpu,
    title: "Engineered Logic",
    body: "Battle-tested architecture under the hood. Pixel-perfect on top, rock solid underneath.",
    tone: "cyan",
  },
  {
    icon: Sparkles,
    title: "Brand Worlds",
    body: "Identity systems with real character. We design worlds players want to stay inside.",
    tone: "magenta",
  },
  {
    icon: Swords,
    title: "Growth Combat",
    body: "Acquisition, retention, conversion. We grind the metrics so your venture levels up fast.",
    tone: "slime",
  },
]

export type Product = {
  name: string
  tag: string
  blurb: string
  tone: "coin" | "magenta" | "cyan" | "slime" | "red" | "blue"
  stat: string
}

export const PRODUCTS: Product[] = [
  {
    name: "ARCADE OS",
    tag: "PLATFORM",
    blurb: "A venture-launch toolkit. Spin up branded product worlds in a weekend, not a quarter.",
    tone: "coin",
    stat: "1.2K studios",
  },
  {
    name: "PIXEL PAY",
    tag: "FINTECH",
    blurb: "Drop-in payments rendered in delightful 8-bit. Checkout flows players actually finish.",
    tone: "cyan",
    stat: "$40M run",
  },
  {
    name: "QUEST CRM",
    tag: "GROWTH",
    blurb: "Turn your funnel into a game. Missions, streaks and loot that move real revenue.",
    tone: "magenta",
    stat: "98% retain",
  },
]

export type Plan = {
  name: string
  price: string
  unit: string
  tone: "coin" | "magenta" | "cyan" | "slime" | "red" | "blue"
  popular?: boolean
  perks: string[]
  cta: string
}

export const PLANS: Plan[] = [
  {
    name: "SIDE QUEST",
    price: "$4K",
    unit: "/ sprint",
    tone: "cyan",
    cta: "Pick this",
    perks: ["1 product sprint", "Brand + UI kit", "2 revisions", "Email support"],
  },
  {
    name: "MAIN STORY",
    price: "$14K",
    unit: "/ month",
    tone: "coin",
    popular: true,
    cta: "Begin a venture",
    perks: [
      "Full product team",
      "Unlimited sprints",
      "Design + engineering",
      "Weekly playtests",
      "Priority support",
    ],
  },
  {
    name: "BOSS MODE",
    price: "Custom",
    unit: "/ venture",
    tone: "magenta",
    cta: "Talk to us",
    perks: ["Dedicated squad", "0 → launch ownership", "Growth combat", "On-call team"],
  },
]

export type FaqItem = { q: string; a: string }

export const FAQS: FaqItem[] = [
  {
    q: "What does SpeakUp actually do?",
    a: "We are a creative venture studio. We bring bold digital visions to reality — strategy, brand, product design and engineering, all under one roof.",
  },
  {
    q: "Why the pixel art?",
    a: "Because 'it cannot be done' is where we begin. The 8-bit world reminds us — and you — that the best products feel like play, not work.",
  },
  {
    q: "How fast can we ship?",
    a: "First playable build inside a single sprint. A full Main Story venture goes from kickoff to launch in 8 to 12 weeks.",
  },
  {
    q: "Do you work with early-stage founders?",
    a: "Absolutely. Side Quest is built for founders who need a sharp, shippable first level before raising.",
  },
  {
    q: "What stack do you build on?",
    a: "Modern web by default — React, TypeScript and edge infra. We pick tools that let us move fast without leaving tech debt loot behind.",
  },
]

export const STATS = [
  { value: "200+", label: "Ventures shipped" },
  { value: "12yr", label: "High score" },
  { value: "40M", label: "Players reached" },
  { value: "98%", label: "Quests cleared" },
]

export const TEAM = [
  { name: "AVA", role: "Game Director", tone: "coin" as const },
  { name: "RIO", role: "Lead Engineer", tone: "cyan" as const },
  { name: "KAI", role: "Brand Wizard", tone: "magenta" as const },
  { name: "NIX", role: "Growth Hacker", tone: "slime" as const },
]

export const TROPHY = Trophy
export const GAMEPAD = Gamepad2
