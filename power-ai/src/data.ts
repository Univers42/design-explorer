import {
  Sparkles,
  Search,
  PenLine,
  Code2,
  GitBranch,
  ShieldCheck,
  Zap,
  LineChart,
} from "lucide-react"

export const HERO_VIDEO_SRC = "/hero.mp4"

/* Trust / social-proof logos (above the fold) */
export const TRUST_LOGOS = [
  "Northwind",
  "Acme Labs",
  "Vertex",
  "Lumina",
  "Catalyst",
  "Polaris",
  "Quantix",
  "Helio",
]

/* Outcome stats — concrete numbers build conversion confidence */
export const STATS = [
  { value: "10×", label: "faster shipping" },
  { value: "28k+", label: "teams onboarded" },
  { value: "4.9/5", label: "average rating" },
  { value: "63%", label: "lower busywork" },
]

export const FEATURES = [
  {
    icon: Search,
    title: "Instant research",
    body: "Ask anything about your market, users, or competitors and get sourced answers in seconds — not afternoons.",
  },
  {
    icon: PenLine,
    title: "Conversion copy",
    body: "Generate headlines, ads, and emails tuned to convert, then A/B variants with one click.",
  },
  {
    icon: Code2,
    title: "Ship-ready code",
    body: "Turn a spec into production components, tests, and docs your engineers actually want to merge.",
  },
  {
    icon: GitBranch,
    title: "Workflow automation",
    body: "Chain steps into repeatable playbooks that run on a trigger while your team sleeps.",
  },
  {
    icon: ShieldCheck,
    title: "Enterprise-grade security",
    body: "SOC 2 Type II, SSO/SAML, and zero data retention on your prompts. Your IP stays yours.",
  },
  {
    icon: LineChart,
    title: "Outcome analytics",
    body: "See exactly which automations moved the needle with built-in impact tracking.",
  },
]

/* 3-step conversion funnel */
export const STEPS = [
  {
    n: "01",
    title: "Connect your stack",
    body: "Plug Power AI into the tools you already use — Slack, GitHub, Notion, your CRM. Two minutes, no engineer required.",
  },
  {
    n: "02",
    title: "Pick a playbook",
    body: "Start from 120+ proven automations for research, content, and code. Or describe the outcome and we build it.",
  },
  {
    n: "03",
    title: "Watch work ship",
    body: "Power AI runs the busywork on autopilot and reports the wins. You approve, it executes.",
  },
]

export const PRICING = [
  {
    name: "Starter",
    price: "$0",
    cadence: "/mo forever",
    tagline: "For solo builders testing the water.",
    cta: "Start free",
    highlight: false,
    features: [
      "1 workspace",
      "200 AI actions / mo",
      "Core research + copy",
      "Community support",
    ],
  },
  {
    name: "Pro",
    price: "$29",
    cadence: "/seat / mo",
    tagline: "For teams shipping every week.",
    cta: "Start 14-day trial",
    highlight: true,
    features: [
      "Unlimited workspaces",
      "Unlimited AI actions",
      "Code + workflow automation",
      "A/B variant generation",
      "Priority support",
    ],
  },
  {
    name: "Scale",
    price: "Custom",
    cadence: "annual",
    tagline: "For orgs with security & scale needs.",
    cta: "Talk to sales",
    highlight: false,
    features: [
      "Everything in Pro",
      "SSO / SAML + SCIM",
      "SOC 2 + DPA",
      "Dedicated success manager",
    ],
  },
]

export const TESTIMONIALS = [
  {
    quote:
      "We cut our launch cycle from six weeks to nine days. Power AI is the single highest-ROI tool in our stack.",
    name: "Maya Chen",
    role: "VP Product, Northwind",
  },
  {
    quote:
      "It paid for itself in the first week. Our growth team ships 4× the experiments with the same headcount.",
    name: "Diego Alvarez",
    role: "Head of Growth, Catalyst",
  },
  {
    quote:
      "The security review was painless and the automations are genuinely production-grade. Rare combination.",
    name: "Priya Nair",
    role: "CTO, Vertex",
  },
]

export const FAQS = [
  {
    q: "Do I need a credit card to start?",
    a: "No. The free Starter plan is free forever and the Pro trial requires no card — you only pay if you choose to keep Pro after 14 days.",
  },
  {
    q: "How fast can I get value?",
    a: "Most teams run their first automation within ten minutes of signing up. Connect a tool, pick a playbook, and you are live.",
  },
  {
    q: "Is my data used to train models?",
    a: "Never. We operate zero data retention on your prompts and outputs, and we are SOC 2 Type II certified with a signed DPA on enterprise plans.",
  },
  {
    q: "Can I cancel anytime?",
    a: "Yes. Cancel in one click from billing — no calls, no retention scripts. You keep access through the end of your billing period.",
  },
  {
    q: "Does it work with my existing tools?",
    a: "Power AI connects to Slack, GitHub, Notion, Linear, HubSpot, Salesforce and 80+ more, with a REST API and webhooks for anything custom.",
  },
]

export const ICONS = { Sparkles, Zap, ShieldCheck }
