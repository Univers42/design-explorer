import {
  Sprout,
  Mountain,
  Flame,
  Compass,
  type LucideIcon,
} from "lucide-react"

export const NAV_LINKS = [
  { label: "Voyages", href: "#voyages" },
  { label: "Worlds", href: "#worlds" },
  { label: "Innovation", href: "#innovation" },
  { label: "Fares", href: "#fares" },
  { label: "Plan Launch", href: "#launch" },
]

export type Feature = {
  icon: LucideIcon
  title: string
  body: string
}

export const FEATURES: Feature[] = [
  {
    icon: Sprout,
    title: "Soil gardens, not steel",
    body: "Every cabin is wrapped in a living wall of terracotta planters — real basil, moss and clover scrubbing the air on the long way out.",
  },
  {
    icon: Flame,
    title: "Slow-burn ion drives",
    body: "No violent burns. A patient clay-warm thrust that pushes you toward Mars over weeks, gentle as a tide going out.",
  },
  {
    icon: Mountain,
    title: "Stone observatories",
    body: "Hand-laid sandstone viewing decks let you watch Earth shrink to a warm pebble through a wide, unhurried window.",
  },
  {
    icon: Compass,
    title: "Wayfinding by hand",
    body: "Trained navigators chart your arc the old way — paper, ink and starlight — with the autopilot only ever a quiet backup.",
  },
]

export type World = {
  name: string
  tag: string
  distance: string
  body: string
  hue: string
}

export const WORLDS: World[] = [
  {
    name: "Mars — Terra Roja",
    tag: "Maiden crewed voyage",
    distance: "225M km",
    body: "Red dust the colour of fired clay. Our first settlement breaks ground in 2026 beneath a dome of woven hemp glass.",
    hue: "from-[#c67b5c] to-[#a85f43]",
  },
  {
    name: "Luna — The Quiet Coast",
    tag: "Weekend retreats",
    distance: "384K km",
    body: "Soft regolith bays for short stays. Watch the sun rise over Earth from a sand-coloured habitat carved into a crater wall.",
    hue: "from-[#d4c4a8] to-[#b5a17e]",
  },
  {
    name: "Titan — The Olive Sea",
    tag: "Deep expedition 2031",
    distance: "1.2B km",
    body: "Methane lakes under an amber sky. For the patient traveller who wants the longest, greenest horizon we offer.",
    hue: "from-[#6b7b3c] to-[#55632f]",
  },
]

export type Fare = {
  name: string
  price: string
  cadence: string
  blurb: string
  perks: string[]
  featured?: boolean
  cta: string
}

export const FARES: Fare[] = [
  {
    name: "Drifter",
    price: "$48k",
    cadence: "per orbit",
    blurb: "A single seat on a shared lunar arc — for the first-time wanderer.",
    perks: [
      "Lunar coast, 4-day passage",
      "Shared soil-garden cabin",
      "Hand-bound voyage journal",
      "Return splashdown included",
    ],
    cta: "Reserve a seat",
  },
  {
    name: "Voyager",
    price: "$310k",
    cadence: "per voyage",
    blurb: "The maiden Mars passage — a private terracotta cabin all your own.",
    perks: [
      "Mars passage, 9-month voyage",
      "Private cabin + living wall",
      "Stone observatory access",
      "Named navigator escort",
      "Surface dome stay, 14 nights",
    ],
    featured: true,
    cta: "Claim a spot",
  },
  {
    name: "Wayfarer",
    price: "Bespoke",
    cadence: "by arrangement",
    blurb: "Charter the whole craft. Choose the world, the route, the season.",
    perks: [
      "Any destination on the chart",
      "Full-craft private charter",
      "Custom soil-garden design",
      "Crew of master navigators",
    ],
    cta: "Speak with us",
  },
]

export type Faq = { q: string; a: string }

export const FAQS: Faq[] = [
  {
    q: "Is it really crewed by people, not autopilot?",
    a: "Yes. Every Space Voyage craft carries trained navigators who chart your arc by hand. The autopilot exists only as a silent backup — we believe the long journey out deserves human hands on the wheel.",
  },
  {
    q: "What is the living wall actually for?",
    a: "The terracotta planters in each cabin are a working part of life support. The basil, clover and moss scrub carbon and add humidity, so the air you breathe smells of soil and green, not recycled steel.",
  },
  {
    q: "How long is the maiden Mars voyage?",
    a: "Roughly nine months out on our slow-burn ion drive, fourteen nights in the surface dome, then the long arc home. We never rush a burn — the passage is the point.",
  },
  {
    q: "Do I need training before launch?",
    a: "A gentle three-week residency at our high-desert launch grounds. You learn to read the stars, tend your garden and move in low gravity. No athletic background required.",
  },
  {
    q: "What if I change my mind after booking?",
    a: "Fares are fully transferable up to ninety days before launch, and refundable in full up to six months out. The sky will still be there when you are ready.",
  },
]

export const STATS = [
  { value: "2026", label: "Maiden Mars voyage" },
  { value: "9 mo", label: "The slow passage out" },
  { value: "100%", label: "Soil-scrubbed cabin air" },
  { value: "3", label: "Worlds on the chart" },
]

export const FOOTER_LINKS: { heading: string; links: string[] }[] = [
  { heading: "Voyages", links: ["Lunar coast", "Mars passage", "Titan expedition", "Charters"] },
  { heading: "The craft", links: ["Soil gardens", "Ion drives", "Observatories", "Navigators"] },
  { heading: "Company", links: ["Our story", "Launch grounds", "Press", "Careers"] },
]
