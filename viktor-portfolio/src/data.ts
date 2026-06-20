import {
  Snowflake,
  Maximize,
  Zap,
  Gauge,
  ShieldCheck,
  Layers,
} from "lucide-react"

export const SPECS = [
  { label: "Stack", value: "React 19 · TS 6" },
  { label: "Logic", value: "VK-01 Engine" },
  { label: "Uptime", value: "99.99%" },
  { label: "Scale", value: "0 → 10M req" },
] as const

export const TAGS = ["TS/JS", "V1", "Full-Stack", "Cloud-Ready"] as const

export const FEATURES = [
  {
    icon: Snowflake,
    title: "Cold-Start Free",
    body: "Edge-resident architecture keeps first paint under 0.8s — visitors never wait, so they never bounce.",
  },
  {
    icon: Maximize,
    title: "Scales On Demand",
    body: "From launch-day spike to 10M requests, the VK-01 engine autoscales without a single redeploy.",
  },
  {
    icon: Zap,
    title: "Ship 2× Faster",
    body: "Fixed-scope sprints with a typed core mean you ship measurable features every single week.",
  },
  {
    icon: Gauge,
    title: "Conversion-Tuned",
    body: "Every surface is instrumented and A/B-ready out of the box. We optimize for revenue, not pageviews.",
  },
  {
    icon: ShieldCheck,
    title: "99.99% Uptime",
    body: "Bank-grade redundancy and live monitoring backed by a written SLA. Your funnel never sleeps.",
  },
  {
    icon: Layers,
    title: "Full-Stack, One Owner",
    body: "Architecture, build and deploy under a single accountable owner. No hand-off, no finger-pointing.",
  },
] as const

export const STEPS = [
  {
    n: "01",
    tone: "problem",
    title: "Free Audit",
    body: "Book a 30-min call. We tear down your current funnel and pinpoint exactly where conversions leak.",
  },
  {
    n: "02",
    tone: "process",
    title: "Fixed-Scope Sprint",
    body: "A clear, priced plan in 48h. You approve, we build on the VK-01 engine — no surprises, no scope creep.",
  },
  {
    n: "03",
    tone: "solution",
    title: "Ship & Measure",
    body: "Live in days, fully instrumented. We watch the numbers with you and iterate toward more revenue.",
  },
] as const

export const STATS = [
  { value: "120+", label: "Teams shipped" },
  { value: "+38%", label: "Avg. conversion lift" },
  { value: "0.8s", label: "Median first paint" },
  { value: "99.99%", label: "Uptime SLA" },
] as const

export const LOGOS = [
  "NORTHWIND",
  "VERTEX",
  "LUMEN",
  "ATLAS",
  "QUANTA",
  "HELIOS",
  "MERIDIAN",
  "FORGE",
] as const

export const TESTIMONIALS = [
  {
    quote:
      "Viktor rebuilt our signup flow on the VK-01 engine and our trial-to-paid rate jumped 41% in three weeks. Numbers don't lie.",
    name: "Dana Reyes",
    role: "VP Growth, Vertex",
    initials: "DR",
  },
  {
    quote:
      "Fastest, cleanest build we've ever shipped. Fixed scope, fixed price, live in nine days. Already booked the next sprint.",
    name: "Marcus Holt",
    role: "Founder, Lumen Labs",
    initials: "MH",
  },
  {
    quote:
      "The audit alone paid for itself. He found three conversion leaks our last agency missed entirely.",
    name: "Aïsha Benali",
    role: "Head of Product, Atlas",
    initials: "AB",
  },
] as const

export const PLANS = [
  {
    name: "Audit",
    price: "Free",
    cadence: "",
    blurb: "See exactly where revenue leaks before you spend a cent.",
    features: [
      "30-min teardown call",
      "Funnel leak report",
      "Prioritised quick-wins",
      "No commitment",
    ],
    cta: "Book the audit",
    highlighted: false,
  },
  {
    name: "Sprint",
    price: "$6,900",
    cadence: "/ 2-wk sprint",
    blurb: "The fixed-scope, fixed-price way to ship on the VK-01 engine.",
    features: [
      "Everything in Audit",
      "Conversion-tuned build",
      "A/B instrumentation",
      "Weekly shippable demos",
      "Async daily updates",
    ],
    cta: "Start a sprint",
    highlighted: true,
    badge: "Most popular",
  },
  {
    name: "Retainer",
    price: "$11,500",
    cadence: "/ month",
    blurb: "A dedicated architect on call for ongoing growth work.",
    features: [
      "Everything in Sprint",
      "Priority roadmap slot",
      "Live monitoring + SLA",
      "Quarterly strategy review",
    ],
    cta: "Talk retainer",
    highlighted: false,
  },
] as const

export const FAQS = [
  {
    q: "How fast can we go live?",
    a: "Most fixed-scope sprints ship to production in 9–14 days. We run weekly shippable demos so you see progress — and start converting — before the sprint even ends.",
  },
  {
    q: "What exactly is the VK-01 React Engine?",
    a: "It's the typed, edge-resident React 19 + TypeScript 6 core we build every project on. It gives you cold-start-free loads, autoscaling and built-in A/B instrumentation from day one.",
  },
  {
    q: "Is the free audit really free?",
    a: "Yes. The 30-minute teardown and the written leak report cost nothing and carry no obligation. Roughly 1 in 3 teams move straight into a sprint afterwards — but only if it's the right call.",
  },
  {
    q: "Do you offer a guarantee?",
    a: "Fixed scope means a fixed price — if it's in the brief, it ships, or you don't pay for it. Uptime is backed by a written 99.99% SLA.",
  },
  {
    q: "Who owns the code?",
    a: "You do, fully, from the first commit. Everything lives in your repo, your cloud, your accounts. No lock-in, ever.",
  },
] as const
