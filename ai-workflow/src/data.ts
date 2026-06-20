import {
  Workflow,
  Zap,
  GitBranch,
  Bot,
  Shield,
  Plug,
  Clock,
  LineChart,
  type LucideIcon,
} from "lucide-react"

export const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how" },
  { label: "Showcase", href: "#showcase" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
]

export type Feature = {
  icon: LucideIcon
  title: string
  body: string
  accent: "violet" | "cyan" | "magenta" | "lime"
}

export const FEATURES: Feature[] = [
  {
    icon: Bot,
    title: "Agentic execution",
    body: "Describe the outcome in plain language. Autonomous agents plan the steps, call your tools, and adapt when reality changes.",
    accent: "violet",
  },
  {
    icon: GitBranch,
    title: "Visual flow builder",
    body: "Drag, branch, and fork. Every node animates as data moves through it, so you literally watch work flow end to end.",
    accent: "cyan",
  },
  {
    icon: Plug,
    title: "300+ native connectors",
    body: "Slack, Notion, HubSpot, Stripe, Postgres, and your own APIs. Two-way sync with zero glue code to maintain.",
    accent: "magenta",
  },
  {
    icon: Clock,
    title: "Triggers that never sleep",
    body: "Schedules, webhooks, file drops, inbound email — kick off runs the instant something happens, 24/7.",
    accent: "lime",
  },
  {
    icon: Shield,
    title: "Guardrails & approvals",
    body: "Human-in-the-loop checkpoints, role-based access, full audit trail. Automate boldly without losing control.",
    accent: "violet",
  },
  {
    icon: LineChart,
    title: "Live observability",
    body: "Real-time run logs, latency heatmaps, and cost per workflow. Spot a bottleneck before it becomes a fire.",
    accent: "cyan",
  },
]

export type Step = {
  no: string
  title: string
  body: string
  icon: LucideIcon
}

export const STEPS: Step[] = [
  {
    no: "01",
    title: "Connect your stack",
    body: "Authenticate the apps you already use in a few clicks. Flowmotion maps the data model for you.",
    icon: Plug,
  },
  {
    no: "02",
    title: "Describe the outcome",
    body: "Type what you want to happen. Our planner drafts a runnable workflow you can tweak on the canvas.",
    icon: Workflow,
  },
  {
    no: "03",
    title: "Ship & let it run",
    body: "Hit publish. Agents execute on every trigger, escalating to you only when a human call is needed.",
    icon: Zap,
  },
]

export type Showcase = {
  tag: string
  title: string
  metric: string
  metricLabel: string
  body: string
  accent: "violet" | "cyan" | "magenta"
}

export const SHOWCASES: Showcase[] = [
  {
    tag: "Revenue ops",
    title: "Lead-to-CRM in seconds",
    metric: "11h",
    metricLabel: "saved / week",
    body: "Inbound leads are enriched, scored, routed, and logged before a rep finishes their coffee.",
    accent: "cyan",
  },
  {
    tag: "Support",
    title: "Self-resolving tickets",
    metric: "63%",
    metricLabel: "auto-resolved",
    body: "Agents triage, draft replies, and pull order data — escalating only the genuinely tricky cases.",
    accent: "violet",
  },
  {
    tag: "Finance",
    title: "Close the books on autopilot",
    metric: "4×",
    metricLabel: "faster close",
    body: "Reconcile transactions, flag anomalies, and assemble the monthly report without a spreadsheet in sight.",
    accent: "magenta",
  },
]

export type Stat = {
  value: number
  suffix: string
  decimals?: number
  label: string
}

export const STATS: Stat[] = [
  { value: 14, suffix: "M+", label: "workflows run monthly" },
  { value: 99.98, suffix: "%", decimals: 2, label: "execution uptime" },
  { value: 320, suffix: "+", label: "native integrations" },
  { value: 11, suffix: "h", label: "saved per person / week" },
]

export const LOGOS = [
  "Northwind",
  "Quanta",
  "Helios",
  "Vectorly",
  "Lumen Labs",
  "Cobalt",
  "Driftwave",
  "Nimbus",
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

export const PLANS: Plan[] = [
  {
    name: "Starter",
    price: "$0",
    period: "/mo",
    blurb: "For solo builders automating their first flows.",
    features: ["3 active workflows", "1,000 runs / month", "50 connectors", "Community support"],
    cta: "Start free",
  },
  {
    name: "Team",
    price: "$49",
    period: "/mo",
    blurb: "For teams shipping automation that compounds.",
    features: [
      "Unlimited workflows",
      "100,000 runs / month",
      "All 320+ connectors",
      "Agentic execution",
      "Approvals & audit log",
      "Priority support",
    ],
    cta: "Start 14-day trial",
    featured: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    blurb: "For orgs with scale, security, and SLAs.",
    features: [
      "Unlimited everything",
      "SSO / SCIM & SOC 2",
      "Private cloud / VPC",
      "Dedicated success engineer",
      "Custom guardrails",
    ],
    cta: "Talk to sales",
  },
]

export type Faq = { q: string; a: string }

export const FAQS: Faq[] = [
  {
    q: "Do I need to write code to build a workflow?",
    a: "No. Describe the outcome in plain language and our planner drafts a runnable flow. You can drop to code for custom steps whenever you want — it's optional, not required.",
  },
  {
    q: "How do the AI agents stay under control?",
    a: "Every workflow can include human-in-the-loop approval gates, role-based permissions, and a full audit trail. Agents only act within the tools and limits you grant them.",
  },
  {
    q: "Which apps can Flowmotion connect to?",
    a: "Over 320 native connectors across CRM, support, finance, data, and messaging — plus a universal HTTP/webhook block and SDK for anything custom.",
  },
  {
    q: "What happens if a step fails mid-run?",
    a: "Flowmotion retries with backoff, isolates the failing node, and can route to a fallback branch or notify you. Nothing silently disappears — every run is logged.",
  },
  {
    q: "Can I try it before committing?",
    a: "Yes. The Starter plan is free forever, and Team includes a 14-day trial with no card required. Cancel anytime.",
  },
]
