export const HLS_SRC =
  "https://stream.mux.com/02gzwandixH4J534bd00JsCvlFfw6ha101WQ00C9b3sGibM.m3u8"

export type Feature = {
  title: string
  body: string
  icon: "radar" | "pen" | "repeat" | "calendar" | "shield" | "spark"
}

export const FEATURES: Feature[] = [
  {
    icon: "radar",
    title: "Finds the right leads",
    body: "EcoVolta V2 mines 200M+ contacts, scores intent in real time, and surfaces accounts ready to buy — no list-building required.",
  },
  {
    icon: "pen",
    title: "Personalizes every line",
    body: "Each message is researched and written per-prospect — never a template. Hover a draft to see exactly why each line was chosen.",
  },
  {
    icon: "repeat",
    title: "Follows up, on its own",
    body: "Multi-step sequences that adapt to replies, opens and silence. The agent decides the channel and the timing for you.",
  },
  {
    icon: "calendar",
    title: "Books the meeting",
    body: "When a prospect bites, the agent negotiates a slot and drops it straight onto your calendar — handoff complete.",
  },
  {
    icon: "shield",
    title: "Guardrails you control",
    body: "Tone, claims, and do-not-contact rules are enforced on every send. Approve in one tap, or let it run on autopilot.",
  },
  {
    icon: "spark",
    title: "Gets sharper weekly",
    body: "Thumbs-up the wins and the model retunes to your ICP. Reply rates climb the longer your agents run.",
  },
]

export type Step = {
  n: string
  title: string
  body: string
}

export const STEPS: Step[] = [
  {
    n: "01",
    title: "Point it at your ICP",
    body: "Describe who you sell to in plain language. The agent translates it into live targeting in seconds.",
  },
  {
    n: "02",
    title: "It researches & writes",
    body: "Per-prospect research becomes personalized first touches, ready for your review or full autopilot.",
  },
  {
    n: "03",
    title: "It runs the sequence",
    body: "Follow-ups, channel switches and timing — handled. You watch the pipeline fill from one dashboard.",
  },
  {
    n: "04",
    title: "You close deals",
    body: "Booked meetings land on your calendar with full context. You just show up and close.",
  },
]

export type Logo = { name: string }
export const CUSTOMERS: Logo[] = [
  { name: "Northwind" },
  { name: "Helio" },
  { name: "Voltline" },
  { name: "Quanta" },
  { name: "Greenfield" },
  { name: "Apex" },
  { name: "Lumen" },
  { name: "Cobalt" },
]

export type Plan = {
  name: string
  monthly: number
  yearly: number
  blurb: string
  features: string[]
  highlight?: boolean
  cta: string
}

export const PLANS: Plan[] = [
  {
    name: "Starter",
    monthly: 49,
    yearly: 39,
    blurb: "For solo founders testing outbound.",
    features: ["1 AI agent", "500 leads / mo", "Email sequences", "Calendar handoff"],
    cta: "Start free",
  },
  {
    name: "Growth",
    monthly: 149,
    yearly: 119,
    blurb: "For teams scaling pipeline fast.",
    features: [
      "5 AI agents",
      "5,000 leads / mo",
      "Email + LinkedIn",
      "Custom guardrails",
      "Weekly retuning",
    ],
    highlight: true,
    cta: "Get started",
  },
  {
    name: "Scale",
    monthly: 399,
    yearly: 329,
    blurb: "For revenue orgs running autopilot.",
    features: [
      "Unlimited agents",
      "50,000 leads / mo",
      "All channels",
      "SSO + audit log",
      "Dedicated success",
    ],
    cta: "Talk to sales",
  },
]

export type Faq = { q: string; a: string }
export const FAQS: Faq[] = [
  {
    q: "How is this different from a template tool?",
    a: "EcoVolta V2 doesn't fill in blanks — it researches each prospect and writes original copy per send, then adapts the whole sequence to how they respond.",
  },
  {
    q: "Will it send without my approval?",
    a: "Only if you tell it to. Run in review mode and approve each batch in one tap, or flip on autopilot once you trust the output.",
  },
  {
    q: "Which channels does it cover?",
    a: "Email on every plan, with LinkedIn and more channels added on Growth and Scale. The agent picks the best channel per prospect.",
  },
  {
    q: "How fast can I be live?",
    a: "Most teams send their first personalized sequence within an hour of describing their ICP. No CSV wrangling, no warm-up scripts.",
  },
  {
    q: "Is my data safe?",
    a: "Do-not-contact lists, tone and claim guardrails are enforced on every message. Scale adds SSO and a full audit log.",
  },
]
