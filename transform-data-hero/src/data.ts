import {
  Upload,
  Sparkles,
  BarChart3,
  Share2,
  Zap,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react"

export const NAV_LINKS = [
  { label: "Platform", href: "#platform" },
  { label: "Features", href: "#features" },
  { label: "Projects", href: "#projects" },
  { label: "Community", href: "#community" },
  { label: "Pricing", href: "#pricing" },
]

export type Feature = {
  icon: LucideIcon
  title: string
  body: string
  color: string
  fg: string
}

export const FEATURES: Feature[] = [
  {
    icon: Upload,
    title: "Drop any dataset",
    body: "CSV, JSON, Sheets, a warehouse table — drag it in and Datablock maps every column in seconds.",
    color: "var(--color-neon)",
    fg: "var(--color-ink)",
  },
  {
    icon: Sparkles,
    title: "Ask in plain English",
    body: "Type a question. GPT-grade reasoning writes the query, runs it, and hands back a clean answer.",
    color: "var(--color-grape)",
    fg: "#ffffff",
  },
  {
    icon: BarChart3,
    title: "Charts that build themselves",
    body: "Every answer ships with a block chart — bar, line, cohort, funnel — picked for the question.",
    color: "var(--color-pink)",
    fg: "#ffffff",
  },
  {
    icon: Share2,
    title: "Share as a block",
    body: "Pin any insight to a board, drop a link, and your whole team is looking at the same truth.",
    color: "var(--color-cyan)",
    fg: "var(--color-ink)",
  },
  {
    icon: Zap,
    title: "Live, not stale",
    body: "Boards refresh on a schedule or on demand — numbers are never older than your last sync.",
    color: "var(--color-sun)",
    fg: "var(--color-ink)",
  },
  {
    icon: ShieldCheck,
    title: "Locked down",
    body: "SOC 2 Type II, row-level access, and a full audit log on every query you ever run.",
    color: "#ffffff",
    fg: "var(--color-ink)",
  },
]

export const STEPS = [
  {
    n: "01",
    title: "Upload",
    body: "Connect a source or drop a file. We profile types, keys and quality on the way in.",
    color: "var(--color-neon)",
  },
  {
    n: "02",
    title: "Ask",
    body: "Type a question like you'd ask a teammate. No SQL, no formulas, no waiting on the data team.",
    color: "var(--color-grape)",
    fg: "#fff",
  },
  {
    n: "03",
    title: "Ship",
    body: "Get an answer, a chart and a shareable block — then act on it before the meeting starts.",
    color: "var(--color-pink)",
    fg: "#fff",
  },
]

export const STATS = [
  { value: "12s", label: "Median answer time", color: "var(--color-neon)" },
  { value: "450M", label: "Rows queried daily", color: "var(--color-cyan)" },
  { value: "98%", label: "Questions answered first try", color: "var(--color-sun)" },
  { value: "7.4k", label: "Teams shipping faster", color: "var(--color-pink)", fg: "#fff" },
]

export const PROJECTS = [
  {
    tag: "GROWTH",
    title: "Retention, decoded",
    body: "A D2C brand cut churn 22% after Datablock surfaced the exact step users dropped off.",
    color: "var(--color-grape)",
    fg: "#fff",
  },
  {
    tag: "FINANCE",
    title: "Close in a day",
    body: "Month-end reconciliation went from a week of spreadsheets to a single live block board.",
    color: "var(--color-neon)",
    fg: "var(--color-ink)",
  },
  {
    tag: "PRODUCT",
    title: "Feature signal",
    body: "PMs ask 'who actually uses this?' and get a cohort chart back before standup ends.",
    color: "var(--color-cyan)",
    fg: "var(--color-ink)",
  },
]

export type Plan = {
  name: string
  price: string
  cadence: string
  blurb: string
  perks: string[]
  cta: string
  variant: "paper" | "ink" | "grape"
  featured?: boolean
  badge?: string
  bg: string
  fg: string
}

export const PLANS: Plan[] = [
  {
    name: "Starter",
    price: "$0",
    cadence: "/forever",
    blurb: "For solo analysts kicking the tyres.",
    perks: ["1 data source", "60 questions / mo", "Block charts", "Community support"],
    cta: "Start free",
    variant: "ink",
    bg: "var(--color-cyan)",
    fg: "var(--color-ink)",
  },
  {
    name: "Team",
    price: "$39",
    cadence: "/seat / mo",
    blurb: "For teams that ship on data daily.",
    perks: [
      "Unlimited sources",
      "Unlimited questions",
      "Shared block boards",
      "Live scheduled syncs",
      "Priority support",
    ],
    cta: "Start 14-day trial",
    variant: "paper",
    featured: true,
    badge: "MOST LOVED",
    bg: "var(--color-grape)",
    fg: "#ffffff",
  },
  {
    name: "Scale",
    price: "Let's talk",
    cadence: "",
    blurb: "For orgs with serious governance.",
    perks: ["SSO + SCIM", "Row-level security", "Audit log export", "Dedicated engineer", "99.9% SLA"],
    cta: "Book a demo",
    variant: "ink",
    bg: "var(--color-sun)",
    fg: "var(--color-ink)",
  },
]

export const FAQS = [
  {
    q: "Do I need to know SQL?",
    a: "Never. You ask in plain English; Datablock writes, runs and explains the query for you. Power users can still drop into raw SQL whenever they want.",
  },
  {
    q: "How fast is 'right away'?",
    a: "Median answer time is about 12 seconds, including the chart. Large warehouse queries depend on your source, but the ask-to-insight loop stays instant.",
  },
  {
    q: "Where does my data live?",
    a: "Your data stays in your warehouse — we query in place. Files you upload are encrypted at rest and never used to train any model.",
  },
  {
    q: "Which sources connect?",
    a: "CSV, JSON, Google Sheets, Postgres, BigQuery, Snowflake, Redshift and more. New connectors ship every month based on community votes.",
  },
  {
    q: "Can I share insights with non-technical teammates?",
    a: "Yes — pin any answer to a block board and share a link. Viewers see live charts without ever touching the query.",
  },
]

export const MARQUEE = [
  "TRANSFORM DATA QUICKLY",
  "ASK ANYTHING",
  "SHIP THE ANSWER",
  "NO SQL NEEDED",
  "BLOCK BOARDS",
  "LIVE INSIGHTS",
]
