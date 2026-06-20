import {
  Boxes,
  GitBranch,
  Gauge,
  KeyRound,
  Terminal,
  Workflow,
} from "lucide-react"

export const navLinks = [
  { label: "Platform", href: "#platform" },
  { label: "Showcase", href: "#showcase" },
  { label: "Pricing", href: "#pricing" },
  { label: "Docs", href: "#faq" },
]

export const features = [
  {
    icon: Terminal,
    kicker: "01 / runtime",
    title: "Self-service catalog",
    body: "Every service, API and template in one searchable graph. Spin a new repo from a golden path in under a minute.",
  },
  {
    icon: GitBranch,
    kicker: "02 / ci",
    title: "Golden paths",
    body: "Opinionated scaffolds wire up CI, observability and on-call automatically. Ship day one, not week one.",
  },
  {
    icon: Gauge,
    kicker: "03 / signals",
    title: "Live service health",
    body: "SLOs, deploys and incidents stream into a single pane. Hover any tile to scrub the last 24 hours.",
  },
  {
    icon: KeyRound,
    kicker: "04 / access",
    title: "Scoped credentials",
    body: "Short-lived tokens, owner-aware RBAC and audit trails baked into the portal — no copy-pasted secrets.",
  },
  {
    icon: Workflow,
    kicker: "05 / flows",
    title: "Composable workflows",
    body: "Drag actions onto any entity. Trigger migrations, rotations and runbooks straight from the catalog.",
  },
  {
    icon: Boxes,
    kicker: "06 / plugins",
    title: "Open plugin SDK",
    body: "Mount your own panels with a typed React SDK. The cursor stays interactive across every surface you build.",
  },
]

export const showcase = [
  {
    tag: "catalog",
    title: "payments-api",
    meta: "go · owner: core-pay · v4.2.1",
    tint: "from-acid/25 to-cyan/10",
  },
  {
    tag: "template",
    title: "edge-worker",
    meta: "ts · golden-path · 12 deploys",
    tint: "from-cyan/25 to-violet/10",
  },
  {
    tag: "service",
    title: "search-index",
    meta: "rust · SLO 99.95% · healthy",
    tint: "from-violet/25 to-acid/10",
  },
]

export const metrics = [
  { value: "1.2k", label: "services indexed" },
  { value: "47s", label: "median scaffold time" },
  { value: "99.95%", label: "portal uptime" },
  { value: "8min", label: "onboarding to first ship" },
]

export const pricing = [
  {
    name: "Indie",
    price: "$0",
    cadence: "/forever",
    blurb: "For solo builders mapping their first stack.",
    features: ["Up to 25 entities", "1 golden path", "Community plugins", "Cursor SDK"],
    cta: "Start free",
    featured: false,
  },
  {
    name: "Team",
    price: "$29",
    cadence: "/seat · mo",
    blurb: "For squads shipping daily across many services.",
    features: [
      "Unlimited entities",
      "Unlimited golden paths",
      "Scoped RBAC + audit",
      "Live health + SLOs",
      "Priority support",
    ],
    cta: "Start 14-day trial",
    featured: true,
  },
  {
    name: "Scale",
    price: "Custom",
    cadence: "",
    blurb: "For platform teams running the whole org.",
    features: ["SSO / SCIM", "Self-host or VPC", "Custom plugins", "SLA + onboarding"],
    cta: "Talk to us",
    featured: false,
  },
]

export const faqs = [
  {
    q: "What exactly is a developer portal?",
    a: "A single front door for everything engineers touch: the service catalog, docs, golden-path templates, scorecards and self-service actions. Cursor stitches them into one interactive surface so nobody hunts across ten tools.",
  },
  {
    q: "Does the interactive cursor break accessibility?",
    a: "No. The custom cursor only activates on fine-pointer devices. Touch and screen-reader users get native cursors, full keyboard focus rings, and reduced-motion is fully respected.",
  },
  {
    q: "Can I bring my own plugins?",
    a: "Yes — the typed React SDK lets you mount panels onto any entity. Your panels inherit the same magnetic-cursor interactions out of the box.",
  },
  {
    q: "How long does it take to onboard a team?",
    a: "Most teams import their catalog from Git in an afternoon. Median time from sign-up to a developer shipping their first scaffolded service is about 8 minutes.",
  },
]
