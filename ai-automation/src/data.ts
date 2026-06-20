import {
  Workflow,
  Bot,
  Plug,
  GaugeCircle,
  ShieldCheck,
  Sparkles,
} from "lucide-react"

export const NAV_LINKS = [
  { label: "Main", href: "#main" },
  { label: "Offering", href: "#offering" },
  { label: "Case", href: "#case" },
  { label: "Rates", href: "#rates" },
]

export const NAV_RIGHT = [
  { label: "Crew", href: "#crew" },
  { label: "Connect", href: "#connect" },
]

/** Conversational hero — scripted chat between operator and the COGNITRA agent. */
export const HERO_THREAD = [
  { role: "user" as const, text: "We lose hours to manual ops. Can you automate it?" },
  {
    role: "ai" as const,
    text: "Yes. I'll map your workflow, deploy an agent, and route the repetitive work through it — no engineers required.",
  },
]

export const SERVICES = [
  {
    icon: Workflow,
    tag: "FLOW-01",
    title: "Custom automation flows",
    body: "We engineer end-to-end automations that connect your tools and run themselves — triggered, monitored, self-healing.",
  },
  {
    icon: Bot,
    tag: "AGENT-02",
    title: "Personalized AI agents",
    body: "Domain-tuned agents that read context, take action, and ask for help only when they need to. Built around your business.",
  },
  {
    icon: Plug,
    tag: "WIRE-03",
    title: "Native integrations",
    body: "300+ connectors — CRM, billing, support, data warehouse. Your agents act across the whole stack from day one.",
  },
  {
    icon: GaugeCircle,
    tag: "SPEED-04",
    title: "Real-time copilots",
    body: "Streaming, in-product copilots that summarize, draft and decide alongside your team with sub-second latency.",
  },
  {
    icon: ShieldCheck,
    tag: "TRUST-05",
    title: "Governance & guardrails",
    body: "Every action is logged, scoped and reversible. SOC 2 controls, PII redaction, and human-in-the-loop approvals.",
  },
  {
    icon: Sparkles,
    tag: "TUNE-06",
    title: "Continuous tuning",
    body: "Your agents improve weekly from real outcomes — we close the loop with evals so quality compounds over time.",
  },
]

/** Node-graph pipeline shown in the "How it works" section. */
export const PIPELINE = [
  { id: "trigger", label: "Trigger", sub: "Event fires" },
  { id: "context", label: "Context", sub: "Agent reads state" },
  { id: "reason", label: "Reason", sub: "Plans the steps" },
  { id: "act", label: "Act", sub: "Calls your tools" },
  { id: "verify", label: "Verify", sub: "Evals + approve" },
]

export const STATS = [
  { value: "41h", label: "saved / team / week" },
  { value: "300+", label: "native connectors" },
  { value: "99.98%", label: "agent uptime" },
  { value: "<400ms", label: "median response" },
]

export const PLANS = [
  {
    name: "Pilot",
    price: "$0",
    cadence: "/ 14-day trial",
    blurb: "Prove one workflow end-to-end.",
    features: ["1 automation flow", "1 AI agent", "Community support", "Usage dashboard"],
    cta: "Start a pilot",
    featured: false,
  },
  {
    name: "Scale",
    price: "$1,490",
    cadence: "/ month",
    blurb: "For teams putting agents into production.",
    features: [
      "Unlimited flows",
      "5 production agents",
      "All 300+ connectors",
      "Governance & audit log",
      "Priority support",
    ],
    cta: "Book a call!",
    featured: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    cadence: "/ tailored",
    blurb: "Dedicated crew, SLAs and security review.",
    features: [
      "Unlimited agents",
      "Private model routing",
      "SSO + SOC 2 pack",
      "Dedicated solutions crew",
      "On-prem / VPC option",
    ],
    cta: "Talk to sales",
    featured: false,
  },
]

export const FAQS = [
  {
    q: "Do we need engineers to run this?",
    a: "No. Our crew builds and ships the flows for you. You get a dashboard to watch agents work and a chat surface to direct them — engineering is optional.",
  },
  {
    q: "How fast is the first automation live?",
    a: "Most pilots ship their first production flow within 5 business days. We map the workflow on day one and deploy the agent against real data the same week.",
  },
  {
    q: "Is our data safe with autonomous agents?",
    a: "Every agent action is scoped, logged and reversible. We support PII redaction, human-in-the-loop approvals, SOC 2 controls and private model routing on Enterprise.",
  },
  {
    q: "Which tools can agents act on?",
    a: "300+ native connectors out of the box — CRM, billing, support, data warehouse, internal APIs. If a tool has an API, your agent can use it.",
  },
]

export const CREW = [
  { name: "Ada N.", role: "Lead automation architect" },
  { name: "Kenji R.", role: "Agent reliability" },
  { name: "Lena V.", role: "Solutions & onboarding" },
  { name: "Marco D.", role: "Governance & security" },
]
