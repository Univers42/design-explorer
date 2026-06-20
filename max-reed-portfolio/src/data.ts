import {
  Frame,
  Component,
  Palette,
  PenTool,
  Layers,
  Type,
  Aperture,
  Globe,
  Camera,
  Brush,
  Box,
  Wand2,
} from "lucide-react"

export const TIMELINE = [
  { years: "2023—NOW", role: "Freelance Creative", org: "Solo Studio" },
  { years: "2020—2023", role: "Head of Brand Design", org: "Rove Studio" },
  { years: "2017—2020", role: "Visual Stylist", org: "Ember Works" },
]

export const SOFTWARE_ROW_1 = [
  Frame,
  Component,
  Palette,
  PenTool,
  Layers,
  Type,
  Aperture,
  Globe,
]

export const SOFTWARE_ROW_2 = [Camera, Brush, Box, Wand2, Frame, Component, Type, Layers]

export const STATS = [
  { value: "10M+", label: "Raised for startups" },
  { value: "120+", label: "Shipped products" },
  { value: "10 yrs", label: "Craft on record" },
]

export const PROJECTS = [
  {
    tag: "BRAND_SYSTEM",
    title: "HALCYON",
    desc: "Full identity overhaul + motion kit for a fintech challenger. Token-driven design system shipped to engineering.",
    meta: ["Identity", "Design System", "Motion"],
    accent: "cyan" as const,
  },
  {
    tag: "PRODUCT_UI",
    title: "ROVE OS",
    desc: "A dark-ops dashboard for logistics teams. HUD-grade data density without the noise.",
    meta: ["Product", "Dashboard", "React"],
    accent: "magenta" as const,
  },
  {
    tag: "CAMPAIGN",
    title: "EMBER//DROP",
    desc: "Story-first launch campaign — film, web, and social. 4.2M organic views in 9 days.",
    meta: ["Campaign", "Art Direction", "Film"],
    accent: "lime" as const,
  },
  {
    tag: "WEB_BUILD",
    title: "NIGHTLINE",
    desc: "Editorial web experience for a music label. Generative covers + neon typographic grid.",
    meta: ["Web", "Generative", "Type"],
    accent: "violet" as const,
  },
]

export const SERVICES = [
  {
    code: "01",
    name: "SPRINT",
    price: "£2.4k",
    cadence: "/ week",
    blurb: "One focused track. Brand, web, or product — pick a lane and ship.",
    perks: ["1 active request at a time", "48h turnaround", "Async Loom updates", "Source files delivered"],
    accent: "cyan" as const,
    featured: false,
  },
  {
    code: "02",
    name: "OPERATOR",
    price: "£7.9k",
    cadence: "/ month",
    blurb: "Full creative partner on retainer. Systems, product, and campaign in one pipeline.",
    perks: [
      "Unlimited requests, 2 in flight",
      "Design system + tokens",
      "Weekly strategy sync",
      "Priority queue",
      "Motion + prototyping",
    ],
    accent: "magenta" as const,
    featured: true,
  },
  {
    code: "03",
    name: "PROJECT",
    price: "Custom",
    cadence: "/ scope",
    blurb: "Defined deliverable, fixed scope. For launches that need a clear finish line.",
    perks: ["Scoped statement of work", "Milestone billing", "Dedicated war-room", "Handoff + docs"],
    accent: "lime" as const,
    featured: false,
  },
]

export const FAQS = [
  {
    q: "How do you actually work?",
    a: "Async-first, terminal-clean. You drop requests into a shared board, I push updates as Looms and Figma links. No standups, no theatre — just signal.",
  },
  {
    q: "What's the turnaround?",
    a: "Sprint requests land in 48 hours. Operator retainer runs a rolling queue with two requests in flight. Project work is milestone-based against a scoped SOW.",
  },
  {
    q: "Do I own the files?",
    a: "Always. Every engagement ships source files, tokens, and documentation. No lock-in, no rented assets.",
  },
  {
    q: "Can you work with my engineers?",
    a: "That's the point. I deliver token-driven systems and production-ready React, so handoff is a merge, not a translation layer.",
  },
  {
    q: "Where are you based?",
    a: "London, GMT. I overlap comfortably with EU and US-East, and run fully remote with the occasional on-site for kickoffs.",
  },
]
