import {
  Compass,
  GaugeCircle,
  GitBranch,
  Sparkles,
  ScanSearch,
  Workflow,
} from "lucide-react"

export const NAV = [
  { label: "Capabilities", href: "#capabilities" },
  { label: "Live Console", href: "#console" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
]

export const STATS = [
  { value: "3.4M", label: "skills mapped" },
  { value: "92%", label: "gap-close rate" },
  { value: "11s", label: "to a skills graph" },
]

export const CAPABILITIES = [
  {
    icon: Compass,
    title: "Map the talent you need",
    body: "Describe a role in plain language. CoderCrest streams back the exact skill graph a GenAI-era team needs — ranked, weighted, and explainable.",
    tag: "intent → graph",
  },
  {
    icon: GaugeCircle,
    title: "Track the talent you have",
    body: "Continuous, ambient assessment quietly keeps every engineer's skill vector current. No quarterly surveys, no stale spreadsheets.",
    tag: "always-on",
  },
  {
    icon: GitBranch,
    title: "Close your gaps",
    body: "The agent proposes the shortest path from where your team is to where the market is going — pairings, learning, and hires.",
    tag: "agentic plan",
  },
  {
    icon: ScanSearch,
    title: "See the market in real time",
    body: "Skill demand shifts weekly. We watch 40k+ signals and tell you which capabilities are appreciating before they spike.",
    tag: "signal feed",
  },
  {
    icon: Workflow,
    title: "Pipelines, not point tools",
    body: "Wire CoderCrest into your HRIS, ATS, and IDP. The graph flows where decisions are made — reviews, staffing, planning.",
    tag: "connected",
  },
  {
    icon: Sparkles,
    title: "Explainable by design",
    body: "Every recommendation ships with its reasoning and the signals behind it. Trust the answer because you can read the why.",
    tag: "transparent",
  },
]

/** Scripted conversation for the live console section */
export const CONVERSATION: {
  role: "user" | "ai"
  text: string
  card?: { title: string; rows: { k: string; v: string }[] }
}[] = [
  {
    role: "user",
    text: "We're building a GenAI platform team. What skills are we missing?",
  },
  {
    role: "ai",
    text: "Analyzing 27 engineers against your target capability graph…",
    card: {
      title: "Gap report · Platform team",
      rows: [
        { k: "Strong", v: "Distributed systems, eval harnesses" },
        { k: "Emerging", v: "RAG architecture, agent orchestration" },
        { k: "Critical gap", v: "Inference cost optimization" },
      ],
    },
  },
  {
    role: "user",
    text: "Close the inference-cost gap without hiring.",
  },
  {
    role: "ai",
    text: "Drafted a 6-week plan: pair Priya with Marcus, route two engineers through the quantization track, and shadow the SRE on-call. Projected gap-close: 92%.",
  },
]

export const PRICING = [
  {
    name: "Scout",
    price: "$0",
    period: "/ forever",
    blurb: "Map one team and feel the difference.",
    features: ["1 team graph", "Manual skill mapping", "Weekly market digest", "Community support"],
    cta: "Start free",
    featured: false,
  },
  {
    name: "Copilot",
    price: "$24",
    period: "/ seat · mo",
    blurb: "Always-on tracking and agentic gap plans.",
    features: [
      "Unlimited team graphs",
      "Ambient skill tracking",
      "Agentic gap-close plans",
      "HRIS + ATS connectors",
      "Explainable recommendations",
    ],
    cta: "Join the movement",
    featured: true,
  },
  {
    name: "Fleet",
    price: "Custom",
    period: "",
    blurb: "Org-wide talent intelligence with controls.",
    features: ["SSO + SCIM", "Private signal models", "Audit + governance", "Dedicated strategist"],
    cta: "Talk to us",
    featured: false,
  },
]

export const FAQ = [
  {
    q: "How is this different from a skills spreadsheet?",
    a: "A spreadsheet is a snapshot you maintain by hand. CoderCrest is a living graph an agent maintains for you — it ingests signals continuously and explains every change.",
  },
  {
    q: "Where does the skill data come from?",
    a: "From the work itself: code, reviews, projects, and your existing HR systems — plus an opt-in ambient assessment. Engineers stay in control of their own vectors.",
  },
  {
    q: "Is my talent data used to train models?",
    a: "Never across customers. On Fleet, signal models are trained privately in your tenant. Everything is auditable and deletable.",
  },
  {
    q: "Can the agent actually act, or just advise?",
    a: "Both. It advises by default and, with your guardrails, can open learning tracks, suggest pairings, and draft requisitions for human approval.",
  },
  {
    q: "How fast is onboarding?",
    a: "Connect a source and your first skills graph streams in under a minute. A full org map typically lands within a day.",
  },
]
