export const NAV_LINKS = [
  { label: "Product", href: "#product" },
  { label: "Method", href: "#method" },
  { label: "Pricing", href: "#pricing" },
  { label: "Questions", href: "#faq" },
] as const

export const STATS = [
  { value: "00.1", label: "Latency, in seconds" },
  { value: "12K+", label: "Teams aligned" },
  { value: "99.99", label: "Uptime, percent" },
  { value: "1", label: "Source of truth" },
]

export const MARQUEE = [
  "CLARITY",
  "FOCUS",
  "SPEED",
  "RESTRAINT",
  "PRECISION",
  "SILENCE",
  "ORDER",
  "ZENITH",
]

export const FEATURES = [
  {
    no: "01",
    title: "One canvas",
    body: "Roadmaps, docs, and tickets share a single surface. No tab-switching, no context tax. Everything your team needs sits on one austere plane.",
  },
  {
    no: "02",
    title: "Instant retrieval",
    body: "Sub-second search across every artifact your team has ever produced. Type a word, get the truth. No spinners, no noise, no guesswork.",
  },
  {
    no: "03",
    title: "Quiet automation",
    body: "Rules run in the background and stay out of the way. Status moves, owners shift, stakeholders learn — all without a single ceremony.",
  },
  {
    no: "04",
    title: "Total privacy",
    body: "Bank-grade encryption, SOC 2 Type II, and a zero-retention default. Your work is yours. We never train on it, we never look.",
  },
  {
    no: "05",
    title: "Composable API",
    body: "A REST and GraphQL surface that mirrors the product one-to-one. Build the workflow you want; we get out of the way completely.",
  },
  {
    no: "06",
    title: "Offline-first",
    body: "The full client lives on your machine and syncs when it can. Lose the network, keep the flow. Conflict-free by design.",
  },
]

export const METHOD = [
  {
    step: "I",
    title: "Capture",
    body: "Drop every idea, brief, and bug into a single inbox. Nothing escapes; nothing is forgotten. The blank page does the thinking.",
  },
  {
    step: "II",
    title: "Distill",
    body: "Triage into a flat hierarchy of intent. Strip the meeting, keep the decision. What remains is only what matters.",
  },
  {
    step: "III",
    title: "Ship",
    body: "Move work to done with a keystroke. Velocity becomes visible, predictable, and quiet. The team simply builds.",
  },
]

export const PRICING = [
  {
    name: "Solo",
    price: "0",
    cadence: "forever",
    blurb: "For the one-person studio that wants nothing in the way.",
    features: ["1 workspace", "Unlimited documents", "7-day history", "Community support"],
    cta: "Start free",
    featured: false,
  },
  {
    name: "Studio",
    price: "18",
    cadence: "/ seat / month",
    blurb: "For small teams who treat restraint as a competitive advantage.",
    features: ["Unlimited workspaces", "Instant retrieval", "Unlimited history", "Quiet automation", "Priority support"],
    cta: "Choose Studio",
    featured: true,
  },
  {
    name: "Enterprise",
    price: "Talk",
    cadence: "custom",
    blurb: "For organizations that demand silence at scale.",
    features: ["SAML & SCIM", "Audit log & DLP", "Dedicated region", "99.99% SLA", "Named engineer"],
    cta: "Contact sales",
    featured: false,
  },
]

export const FAQS = [
  {
    q: "Why only black and white?",
    a: "Color is a decision, and every decision is a small tax on attention. We removed it so your work — not our interface — is the thing you see. Contrast does the rest.",
  },
  {
    q: "Can I import from other tools?",
    a: "Yes. ZENITH reads from Jira, Linear, Notion, and plain Markdown out of the box. Most teams migrate a full workspace in under an hour with zero data loss.",
  },
  {
    q: "How is my data secured?",
    a: "Everything is encrypted in transit and at rest, we hold SOC 2 Type II, and our default is zero-retention. We never train models on customer content, period.",
  },
  {
    q: "Is there a real free plan?",
    a: "There is. Solo is free forever — not a trial. One person, unlimited documents, no credit card. Upgrade only when a teammate joins you.",
  },
  {
    q: "Do you offer self-hosting?",
    a: "Enterprise customers can run ZENITH inside a dedicated region or fully on-premise. Talk to sales and we will design the deployment around your constraints.",
  },
]

export const FOOTER_COLUMNS = [
  {
    heading: "Product",
    links: ["Overview", "Method", "Pricing", "Changelog", "Roadmap"],
  },
  {
    heading: "Company",
    links: ["Manifesto", "Careers", "Press", "Contact", "Legal"],
  },
  {
    heading: "Resources",
    links: ["Docs", "API", "Status", "Community", "Security"],
  },
]
