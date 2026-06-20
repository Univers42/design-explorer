import type { LucideIcon } from "lucide-react"
import {
  Newspaper,
  Radar,
  BarChart3,
  Users,
  CalendarClock,
  Sparkles,
  Mail,
  ShieldCheck,
  Workflow,
  Globe2,
  FileText,
  Gauge,
} from "lucide-react"

export type Feature = {
  icon: LucideIcon
  title: string
  desc: string
  accent: string // css var color
  tag: string
}

/* Section 2: Feature grid (4-6) — Feature-Rich Showcase core. */
export const features: Feature[] = [
  {
    icon: Radar,
    title: "Media monitoring",
    desc: "Track every mention across 2M+ outlets, podcasts and social in real time, with sentiment scored automatically.",
    accent: "var(--feat-orange)",
    tag: "Listen",
  },
  {
    icon: Users,
    title: "Journalist CRM",
    desc: "A living database of reporters, beats and past pitches so the whole agency knows who owns each relationship.",
    accent: "var(--feat-blue)",
    tag: "Connect",
  },
  {
    icon: Mail,
    title: "Smart pitching",
    desc: "Personalised pitches at scale with open, reply and coverage tracking baked into every send.",
    accent: "var(--feat-violet)",
    tag: "Outreach",
  },
  {
    icon: BarChart3,
    title: "Coverage reporting",
    desc: "Auto-built client reports — reach, AVE, share of voice — ready to ship in one click, on your brand.",
    accent: "var(--feat-emerald)",
    tag: "Prove",
  },
  {
    icon: CalendarClock,
    title: "Campaign planner",
    desc: "Plan launches, embargoes and approvals on one timeline the whole pod can see and steer.",
    accent: "var(--feat-amber)",
    tag: "Plan",
  },
  {
    icon: Sparkles,
    title: "AI press drafts",
    desc: "Turn a brief into a press release, boilerplate and three subject lines in seconds — then edit, never start blank.",
    accent: "var(--feat-pink)",
    tag: "Create",
  },
]

/* Section 3: Use cases / benefits — alternating split rows. */
export type UseCase = {
  icon: LucideIcon
  kicker: string
  title: string
  desc: string
  points: string[]
}

export const useCases: UseCase[] = [
  {
    icon: Workflow,
    kicker: "For agency leaders",
    title: "Run every account from one command centre",
    desc: "Stop stitching together inboxes, spreadsheets and four other tools. Convix unifies monitoring, pitching, CRM and reporting so your team works in one place — and you finally see the whole book of business.",
    points: [
      "One workspace per client, shared across the pod",
      "Capacity and pipeline view across all accounts",
      "Approvals and SLAs that never slip through the cracks",
    ],
  },
  {
    icon: Gauge,
    kicker: "For account managers",
    title: "Win more coverage in half the hours",
    desc: "AI drafts, a smart media list and reply tracking mean less busywork and more placements. Spend your day on the relationships and the story — not on formatting another status report.",
    points: [
      "AI-assisted pitches that match each reporter's beat",
      "Live coverage feed the moment a story lands",
      "Client-ready reports generated in a single click",
    ],
  },
]

/* Section 5: comparison table (Feature-Rich Showcase technique). */
export const comparisonRows: { label: string; convix: boolean; legacy: boolean; manual: boolean }[] = [
  { label: "Real-time media monitoring", convix: true, legacy: true, manual: false },
  { label: "Built-in journalist CRM", convix: true, legacy: false, manual: false },
  { label: "AI press-release drafting", convix: true, legacy: false, manual: false },
  { label: "One-click client reporting", convix: true, legacy: false, manual: false },
  { label: "Campaign + approval planner", convix: true, legacy: true, manual: false },
  { label: "Single price, unlimited seats", convix: true, legacy: false, manual: true },
]

export const stats = [
  { value: "2M+", label: "Outlets monitored" },
  { value: "48%", label: "More placements" },
  { value: "9 hrs", label: "Saved per week, per seat" },
  { value: "320+", label: "Agencies onboard" },
]

export const logos = [
  "NorthLine",
  "Brightwell PR",
  "Atlas & Co",
  "Meridian",
  "Stagecraft",
  "Harborlight",
  "Volt Comms",
  "Field Notes",
]

export type Plan = {
  name: string
  price: string
  period: string
  blurb: string
  features: string[]
  cta: string
  featured?: boolean
}

export const plans: Plan[] = [
  {
    name: "Studio",
    price: "$49",
    period: "/seat / mo",
    blurb: "For boutique teams getting organised.",
    features: [
      "Up to 5 client workspaces",
      "Media monitoring (250k outlets)",
      "Journalist CRM",
      "Standard coverage reports",
    ],
    cta: "Start free trial",
  },
  {
    name: "Agency",
    price: "$89",
    period: "/seat / mo",
    blurb: "The all-in-one stack growing agencies run on.",
    features: [
      "Unlimited client workspaces",
      "Full monitoring (2M+ outlets)",
      "AI pitching + press drafts",
      "Branded one-click reporting",
      "Campaign planner + approvals",
    ],
    cta: "Get early access",
    featured: true,
  },
  {
    name: "Network",
    price: "Custom",
    period: "",
    blurb: "For multi-office networks and holding groups.",
    features: [
      "SSO, SCIM & audit logs",
      "Dedicated success manager",
      "API + data warehouse sync",
      "Custom SLAs & onboarding",
    ],
    cta: "Talk to sales",
  },
]

export const faqs = [
  {
    q: "How long does it take to onboard my agency?",
    a: "Most teams are live in under a week. We migrate your contacts, set up client workspaces and run a 60-minute training — your success manager handles the heavy lifting.",
  },
  {
    q: "Can I keep my existing media database?",
    a: "Yes. Import your journalist contacts via CSV or sync from your current CRM. Convix de-duplicates and enriches them with current beats and outlets automatically.",
  },
  {
    q: "Does Convix replace my monitoring tool?",
    a: "For most agencies, yes. Convix monitors 2M+ outlets, podcasts and social channels with automatic sentiment and share-of-voice — no separate subscription required.",
  },
  {
    q: "Is my client data secure?",
    a: "All data is encrypted in transit and at rest. Network plans add SSO, SCIM provisioning, audit logs and a signed DPA. We're SOC 2 Type II aligned.",
  },
  {
    q: "What happens after the free trial?",
    a: "You keep everything you built. Pick a plan when you're ready — no credit card required to start, and you can change or cancel anytime.",
  },
]

export const navLinks = [
  { label: "Home", href: "#home", dot: true },
  { label: "Features", href: "#features" },
  { label: "About", href: "#about" },
  { label: "Pages", href: "#pricing", accent: true },
]

export const trustIcons: { icon: LucideIcon; label: string }[] = [
  { icon: ShieldCheck, label: "SOC 2 aligned" },
  { icon: Globe2, label: "2M+ outlets" },
  { icon: FileText, label: "1-click reports" },
  { icon: Newspaper, label: "Live coverage" },
]
