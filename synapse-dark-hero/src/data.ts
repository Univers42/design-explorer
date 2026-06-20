import {
  Boxes,
  GitBranch,
  Database,
  Rocket,
  ShieldCheck,
  Activity,
  Cpu,
  Workflow,
} from "lucide-react"

export const HLS_SRC =
  "https://stream.mux.com/9JXDljEVWYwWu01PUkAemafDugK89o01BR6zqJ3aS9u00A.m3u8"

export const navLinks = [
  { label: "Features", href: "#features", active: true },
  { label: "Insights", href: "#insights" },
  { label: "About", href: "#about" },
  { label: "Case Studies", href: "#cases", strike: true },
  { label: "Contact", href: "#contact" },
]

export const integrations = ["GitHub", "Vercel", "Linear"]

export const marqueeLogos = [
  "NEONWORKS",
  "RETROCORP",
  "SUNSET LABS",
  "HYPERGRID",
  "AZURE//WAVE",
  "MIAMI OS",
  "CHROME.IO",
  "VAPOR9",
]

export const features = [
  {
    icon: Workflow,
    title: "Test in parallel",
    body: "Spin up ephemeral preview lanes for every branch. Run your full suite across the grid in seconds, not coffee breaks.",
    tag: "01 / PIPELINE",
  },
  {
    icon: Rocket,
    title: "Ship at lightspeed",
    body: "One-click promotion from preview to production. Immutable, signed releases with instant rollback baked in.",
    tag: "02 / DEPLOY",
  },
  {
    icon: Activity,
    title: "Observe everything",
    body: "Live traces, neon-bright dashboards and anomaly alerts. Know what broke before your users do.",
    tag: "03 / SIGNAL",
  },
  {
    icon: ShieldCheck,
    title: "Secure by default",
    body: "SOC 2 controls, secret rotation and policy-as-code. Compliance that runs on autopilot.",
    tag: "04 / TRUST",
  },
  {
    icon: Database,
    title: "Branchable data",
    body: "Fork your database like code. Seed, snapshot and reset environments without breaking a sweat.",
    tag: "05 / STATE",
  },
  {
    icon: Cpu,
    title: "Edge runtime",
    body: "Deploy functions to 90+ regions. Sub-30ms cold starts that feel like they were always warm.",
    tag: "06 / EDGE",
  },
]

export const showcase = [
  {
    kicker: "BUILD",
    title: "From idea to artifact",
    body: "Compose pipelines visually or in code. Synapse stitches build, test and deploy into one luminous flow you can actually see.",
    icon: GitBranch,
  },
  {
    kicker: "SCALE",
    title: "Grids that grow with you",
    body: "Autoscaling that anticipates load. Pay for what you run, glow for what you ship — no surprise invoices at sunrise.",
    icon: Boxes,
  },
]

export const stats = [
  { value: "11.4M", label: "Deploys / month" },
  { value: "99.99%", label: "Uptime SLA" },
  { value: "28ms", label: "Median p95" },
  { value: "4.2k", label: "Teams onboard" },
]

export const pricing = [
  {
    name: "Cassette",
    price: "$0",
    period: "/forever",
    blurb: "For solo builders chasing the sunset.",
    features: ["3 projects", "Preview lanes", "Community support", "1 GB edge cache"],
    cta: "Get Started for Free",
    highlight: false,
  },
  {
    name: "Hyperwave",
    price: "$42",
    period: "/month",
    blurb: "For teams that ship at the speed of light.",
    features: [
      "Unlimited projects",
      "Parallel test grid",
      "Branchable data",
      "Priority signal alerts",
      "SSO + audit log",
    ],
    cta: "Start 14-day trial",
    highlight: true,
  },
  {
    name: "Cosmos",
    price: "Custom",
    period: "",
    blurb: "For orgs operating at planetary scale.",
    features: ["Dedicated grid", "On-prem edge", "SLA & TAM", "Custom compliance"],
    cta: "Let's Get Connected",
    highlight: false,
  },
]

export const faqs = [
  {
    q: "What exactly is Synapse?",
    a: "Synapse is a retro-futuristic delivery platform — it connects testing, deployment and observability into a single neon-lit pipeline so your team ships with confidence.",
  },
  {
    q: "Do you integrate with my stack?",
    a: "Yes. Synapse plugs into GitHub, Vercel, Linear and 60+ other tools out of the box. If we don't have it, our open webhook API will.",
  },
  {
    q: "Is the free plan really free forever?",
    a: "Absolutely. The Cassette tier never expires and never asks for a card. Upgrade only when your grid outgrows it.",
  },
  {
    q: "How fast can I migrate?",
    a: "Most teams are live within an afternoon. Import your config, point your repo, and watch the first deploy glow within minutes.",
  },
  {
    q: "What about data residency?",
    a: "Choose your region. Cosmos customers get dedicated grids and on-prem edge nodes for full residency control.",
  },
]
