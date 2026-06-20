import {
  Workflow,
  Bot,
  GitBranch,
  Shield,
  Gauge,
  Boxes,
} from "lucide-react"

export const NAV_LINKS = [
  { label: "Solutions", href: "#features" },
  { label: "For Teams", href: "#showcase" },
  { label: "Pricing", href: "#pricing" },
  { label: "Learn Hub", href: "#faq" },
]

export const PARTNERS = [
  "NORTHWIND",
  "ACME CORP",
  "VERTEX",
  "MONOLITH",
  "QUANTA",
  "HELIOS",
]

export type Feature = {
  icon: typeof Workflow
  title: string
  body: string
  color: "red" | "blue" | "yellow"
}

export const FEATURES: Feature[] = [
  {
    icon: Workflow,
    title: "Unified Workflows",
    body: "Connect every app into one canvas. Sync AI threads tasks, docs and chat so context never breaks.",
    color: "red",
  },
  {
    icon: Bot,
    title: "Agentic Automation",
    body: "Delegate the busywork. Autonomous agents draft, triage and route work the moment it lands.",
    color: "blue",
  },
  {
    icon: GitBranch,
    title: "Smart Branching",
    body: "Fork a project, test an idea, merge what wins. Versioned workspaces keep teams fearless.",
    color: "yellow",
  },
  {
    icon: Shield,
    title: "Bank-Grade Trust",
    body: "SOC 2 Type II, SSO and field-level encryption. Your data stays governed and yours.",
    color: "blue",
  },
  {
    icon: Gauge,
    title: "Realtime Sync",
    body: "Sub-100ms updates across devices. Everyone sees the same source of truth, instantly.",
    color: "yellow",
  },
  {
    icon: Boxes,
    title: "Composable Blocks",
    body: "Build the workspace your team actually needs from modular, drag-and-drop building blocks.",
    color: "red",
  },
]

export type Step = {
  no: string
  title: string
  body: string
}

export const STEPS: Step[] = [
  {
    no: "01",
    title: "Connect",
    body: "Link your stack in minutes. 120+ native integrations, zero migration headaches.",
  },
  {
    no: "02",
    title: "Compose",
    body: "Snap together workflows from primitive blocks. No code, no ceiling.",
  },
  {
    no: "03",
    title: "Sync",
    body: "Let agents run the loop. Sync AI keeps every team, tool and task in lockstep.",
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
  color: "red" | "blue" | "yellow"
}

export const PLANS: Plan[] = [
  {
    name: "Starter",
    price: "$0",
    cadence: "/forever",
    tagline: "For solo builders shipping fast.",
    features: ["Up to 3 workspaces", "Core integrations", "1 AI agent", "Community support"],
    cta: "Start free",
    featured: false,
    color: "yellow",
  },
  {
    name: "Team",
    price: "$24",
    cadence: "/seat / mo",
    tagline: "For teams that move as one.",
    features: [
      "Unlimited workspaces",
      "All 120+ integrations",
      "Unlimited AI agents",
      "Smart branching",
      "Priority support",
    ],
    cta: "Get started",
    featured: true,
    color: "blue",
  },
  {
    name: "Scale",
    price: "$59",
    cadence: "/seat / mo",
    tagline: "For orgs at full velocity.",
    features: ["Everything in Team", "SSO + SCIM", "SOC 2 + audit logs", "Dedicated CSM", "99.99% SLA"],
    cta: "Talk to sales",
    featured: false,
    color: "red",
  },
]

export type Stat = { value: string; label: string }

export const STATS: Stat[] = [
  { value: "18.3K+", label: "Active teams" },
  { value: "4.9", label: "Average rating" },
  { value: "120+", label: "Integrations" },
  { value: "<100ms", label: "Sync latency" },
]

export const FAQS = [
  {
    q: "What exactly does Sync AI do?",
    a: "Sync AI unifies your tools, tasks and team into one intelligent workspace. Agents automate the busywork while realtime sync keeps everyone aligned on a single source of truth.",
  },
  {
    q: "How long does setup take?",
    a: "Most teams are live in under 15 minutes. Connect your stack through 120+ native integrations and import existing projects with one click — no migration project required.",
  },
  {
    q: "Is my data secure?",
    a: "Yes. Sync AI is SOC 2 Type II certified with SSO, SCIM provisioning, field-level encryption and full audit logs. Your data stays governed, isolated and yours.",
  },
  {
    q: "Can I try it before paying?",
    a: "Absolutely. The Starter plan is free forever, and every paid plan includes a 14-day trial with no credit card required.",
  },
  {
    q: "Do you support enterprise rollouts?",
    a: "The Scale plan ships with SSO, dedicated onboarding, a named customer success manager and a 99.99% uptime SLA for organizations at full velocity.",
  },
]
