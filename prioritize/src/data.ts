import {
  Inbox,
  ListChecks,
  CalendarRange,
  Users,
  Zap,
  Target,
  LayoutGrid,
  Repeat,
  BellRing,
  type LucideIcon,
} from "lucide-react"

export const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "Solutions", href: "#solutions" },
  { label: "Resources", href: "#workflow" },
  { label: "Pricing", href: "#pricing" },
]

export type Feature = {
  icon: LucideIcon
  title: string
  body: string
  /** solid flat accent color */
  color: string
}

export const FEATURES: Feature[] = [
  {
    icon: Inbox,
    title: "Frictionless capture",
    body: "Drop any thought into your inbox in one tap. Sort it later — nothing slips through.",
    color: "#2563eb",
  },
  {
    icon: ListChecks,
    title: "Priority that's clear",
    body: "Rank work by impact, not noise. Your top three are always front and centre.",
    color: "#16a34a",
  },
  {
    icon: CalendarRange,
    title: "Plan the week",
    body: "Drag tasks onto a flat, readable timeline. See the load before you commit.",
    color: "#f97316",
  },
  {
    icon: Users,
    title: "Built for teams",
    body: "Assign, comment and hand off. Everyone sees the same single source of truth.",
    color: "#7c3aed",
  },
  {
    icon: Repeat,
    title: "Recurring routines",
    body: "Set it once and let the habits run. Daily, weekly or custom cadences.",
    color: "#0ea5e9",
  },
  {
    icon: BellRing,
    title: "Smart nudges",
    body: "Gentle reminders that respect your focus — never a wall of red badges.",
    color: "#d32f2f",
  },
]

export type Solution = {
  icon: LucideIcon
  title: string
  body: string
  color: string
}

export const SOLUTIONS: Solution[] = [
  {
    icon: Target,
    title: "For founders",
    body: "Keep the whole roadmap in one flat board and ship the next milestone fast.",
    color: "#2563eb",
  },
  {
    icon: LayoutGrid,
    title: "For product teams",
    body: "Backlog, sprint and shipped — three columns, zero clutter.",
    color: "#7c3aed",
  },
  {
    icon: Zap,
    title: "For solo makers",
    body: "Capture sparks, batch the busywork, protect time for deep creative work.",
    color: "#f97316",
  },
]

export const WORKFLOW = [
  {
    step: "01",
    title: "Capture",
    body: "Brain-dump every idea, task and note into a single tidy inbox.",
    color: "#2563eb",
  },
  {
    step: "02",
    title: "Prioritize",
    body: "Drag the work that matters to the top. The rest waits patiently.",
    color: "#f97316",
  },
  {
    step: "03",
    title: "Ship",
    body: "Move tasks to done, celebrate the win, repeat tomorrow.",
    color: "#16a34a",
  },
]

export type Plan = {
  name: string
  price: string
  cadence: string
  tagline: string
  features: string[]
  cta: string
  featured: boolean
  color: string
}

export const PLANS: Plan[] = [
  {
    name: "Starter",
    price: "$0",
    cadence: "forever",
    tagline: "For one person getting organized.",
    features: ["Unlimited tasks", "3 priority boards", "Daily planner", "Mobile + web"],
    cta: "Get started",
    featured: false,
    color: "#16a34a",
  },
  {
    name: "Pro",
    price: "$9",
    cadence: "per user / month",
    tagline: "For makers who ship every week.",
    features: [
      "Everything in Starter",
      "Unlimited boards",
      "Recurring routines",
      "Smart nudges",
      "Calendar sync",
    ],
    cta: "Start free trial",
    featured: true,
    color: "#2563eb",
  },
  {
    name: "Team",
    price: "$19",
    cadence: "per user / month",
    tagline: "For teams who move together.",
    features: [
      "Everything in Pro",
      "Shared workspaces",
      "Roles & permissions",
      "Admin analytics",
      "Priority support",
    ],
    cta: "Talk to sales",
    featured: false,
    color: "#7c3aed",
  },
]

export const FAQS = [
  {
    q: "Is the free plan really free?",
    a: "Yes. Starter is free forever with unlimited tasks and three priority boards. No credit card, no trial countdown.",
  },
  {
    q: "Can I import from my current tool?",
    a: "Drop in a CSV or connect Todoist, Trello and Notion in a couple of clicks. Your tasks land sorted and ready.",
  },
  {
    q: "Does Prioritize work offline?",
    a: "The mobile and desktop apps cache everything locally and sync the moment you're back online.",
  },
  {
    q: "How does team billing work?",
    a: "You're billed per active seat, monthly or annually. Add or remove people any time and we prorate the difference.",
  },
  {
    q: "Is my data secure?",
    a: "Everything is encrypted in transit and at rest, and we never sell your data. Export it whenever you like.",
  },
]

export const STATS = [
  { value: "2.4M", label: "tasks shipped weekly", color: "#2563eb" },
  { value: "120k", label: "active makers", color: "#16a34a" },
  { value: "4.9", label: "average rating", color: "#f97316" },
  { value: "98%", label: "would recommend", color: "#7c3aed" },
]
