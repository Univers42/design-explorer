import {
  Layers,
  Sparkles,
  Gauge,
  Users,
  CalendarClock,
  ShieldCheck,
} from "lucide-react"

export const NAV_LINKS = [
  { label: "Workspace", href: "#workspace" },
  { label: "Features", href: "#features" },
  { label: "Performance", href: "#performance" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
]

export const FEATURES = [
  {
    icon: Layers,
    title: "One calm surface",
    body: "Tasks, docs and timelines layered into a single frosted workspace. Everything in view, nothing in your way.",
    tint: "iris" as const,
  },
  {
    icon: Sparkles,
    title: "Nexar AI insights",
    body: "Ask Nexar what's blocking the sprint. It reads your board, your commits and your calendar, then answers in plain words.",
    tint: "rose" as const,
  },
  {
    icon: Gauge,
    title: "Live performance",
    body: "Velocity, cycle time and focus hours render in real time — translucent charts that float above your work.",
    tint: "iris" as const,
  },
  {
    icon: Users,
    title: "Crew, in sync",
    body: "Solo or Crew mode in one tap. Presence, mentions and handoffs feel like the team is in the same room.",
    tint: "rose" as const,
  },
  {
    icon: CalendarClock,
    title: "Adaptive planning",
    body: "Drag a deadline and the plan re-flows. Nexar re-balances workload so no one carries a hidden mountain.",
    tint: "iris" as const,
  },
  {
    icon: ShieldCheck,
    title: "Quiet security",
    body: "SOC 2 Type II, SSO and granular roles — enterprise armour wrapped in a surface that never feels heavy.",
    tint: "rose" as const,
  },
]

export const STATS = [
  { value: "3.4x", label: "faster sprint reviews" },
  { value: "41%", label: "less context-switching" },
  { value: "12k+", label: "teams in flow" },
  { value: "99.98%", label: "uptime, last 12 mo" },
]

export const TASKS = [
  { title: "Ship onboarding redesign", crew: "Design", progress: 82, tag: "Active" },
  { title: "Migrate billing to v3", crew: "Platform", progress: 47, tag: "In review" },
  { title: "Q3 OKR planning", crew: "Leadership", progress: 64, tag: "Active" },
  { title: "Nexar AI model eval", crew: "Research", progress: 28, tag: "Blocked" },
]

export const PRICING = [
  {
    name: "Solo",
    price: "$0",
    period: "/forever",
    blurb: "For one mind that wants to stay clear.",
    features: ["Unlimited tasks", "1 workspace", "7-day insights history", "Nexar AI (lite)"],
    cta: "Start free",
    highlighted: false,
  },
  {
    name: "Crew",
    price: "$14",
    period: "/seat · mo",
    blurb: "For teams who ship in the open.",
    features: [
      "Everything in Solo",
      "Unlimited workspaces",
      "Live performance dashboards",
      "Full Nexar AI insights",
      "Roles, SSO & audit log",
    ],
    cta: "Start 14-day trial",
    highlighted: true,
  },
  {
    name: "Scale",
    price: "Let's talk",
    period: "",
    blurb: "For orgs that need glass at scale.",
    features: ["Everything in Crew", "SOC 2 + custom DPA", "Dedicated success", "SAML & SCIM", "99.99% SLA"],
    cta: "Contact sales",
    highlighted: false,
  },
]

export const FAQS = [
  {
    q: "What exactly is Nexar?",
    a: "Nexar is a project workspace that puts tasks, performance and AI insights on one frosted-glass surface — so your team can plan, ship and stay in flow without juggling six tabs.",
  },
  {
    q: "How does Nexar AI work?",
    a: "It reads the signals you already produce — board changes, commits, calendar — and answers questions in plain language: what's blocked, who's overloaded, what's likely to slip. You stay in control; it never moves work without you.",
  },
  {
    q: "Can I switch between Solo and Crew?",
    a: "Yes. Toggle Solo or Crew at the top of any workspace. Solo hides the team layer for deep focus; Crew brings presence, mentions and handoffs back in a single tap.",
  },
  {
    q: "Is my data secure?",
    a: "Nexar is SOC 2 Type II with SSO, granular roles and a full audit log. Data is encrypted in transit and at rest, and we never train shared models on your private content.",
  },
  {
    q: "Do you offer a free plan?",
    a: "Solo is free forever for individuals. Crew has a 14-day trial with no card required, and Scale is custom for larger organisations.",
  },
]
