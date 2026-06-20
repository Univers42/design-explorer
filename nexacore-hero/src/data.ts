import {
  Gauge,
  ShieldCheck,
  Cpu,
  Activity,
  GitBranch,
  Boxes,
} from "lucide-react"

export const NAV_LINKS = [
  { label: "What We Build", href: "#build" },
  { label: "Our Method", href: "#method" },
  { label: "Who We Are", href: "#about" },
  { label: "Thinking", href: "#faq" },
]

export const FEATURES = [
  {
    icon: Gauge,
    title: "Realtime Telemetry",
    body: "Every node, every region — surfaced on one analog-precise console. Latency, saturation, and errors read like instruments, not spreadsheets.",
  },
  {
    icon: ShieldCheck,
    title: "Hardened by Default",
    body: "Zero-trust mesh, signed artifacts, and immutable audit rails. Compliance is wired into the chassis, not bolted on afterward.",
  },
  {
    icon: Cpu,
    title: "Fleet Provisioning",
    body: "Spin up thousands of machines from a single lever. Declarative blueprints turn intent into running infrastructure in seconds.",
  },
  {
    icon: Activity,
    title: "Predictive Autoscale",
    body: "Demand curves are read before they crest. NexaCore pre-warms capacity so the dial never redlines under load.",
  },
  {
    icon: GitBranch,
    title: "GitOps Native",
    body: "Your repository is the source of truth. Every drift is detected, reconciled, and logged with engraved precision.",
  },
  {
    icon: Boxes,
    title: "Multi-Cloud Bay",
    body: "AWS, GCP, Azure, and bare metal docked into one operator panel. Move workloads across vendors without re-tooling.",
  },
]

export const METHOD = [
  {
    step: "01",
    title: "Provision",
    body: "Declare your fleet once. NexaCore machines the blueprint into live, hardened infrastructure across every region you target.",
  },
  {
    step: "02",
    title: "Observe",
    body: "Read the whole estate from a single control deck — gauges, LEDs, and traces calibrated for the moment something drifts.",
  },
  {
    step: "03",
    title: "Scale",
    body: "Pull the lever and capacity follows demand. Predictive autoscale keeps the needle in the green, automatically.",
  },
]

export const STATS = [
  { value: "99.99%", label: "Fleet Uptime" },
  { value: "4.2M", label: "Nodes Under Management" },
  { value: "<40ms", label: "Median Control Latency" },
  { value: "37", label: "Regions Online" },
]

export const PLANS = [
  {
    name: "Operator",
    price: "$0",
    cadence: "/ forever",
    blurb: "For a single team taking the controls.",
    features: ["Up to 25 nodes", "Realtime telemetry", "Community support", "GitOps reconcile"],
    accent: false,
  },
  {
    name: "Fleet",
    price: "$890",
    cadence: "/ month",
    blurb: "For growing estates that can't go dark.",
    features: ["Unlimited nodes", "Predictive autoscale", "Multi-cloud bay", "24/7 on-call line", "SOC 2 audit rails"],
    accent: true,
  },
  {
    name: "Foundry",
    price: "Custom",
    cadence: "",
    blurb: "For regulated, global infrastructure.",
    features: ["Dedicated control plane", "Bare-metal provisioning", "White-glove onboarding", "Custom compliance", "Named architect"],
    accent: false,
  },
]

export const FAQS = [
  {
    q: "Is NexaCore a replacement for our existing tooling?",
    a: "NexaCore docks alongside what you already run. It reads your Terraform, Kubernetes, and cloud APIs and presents them on a single control deck — you keep your sources of truth, we give you the instruments.",
  },
  {
    q: "How does provisioning across multiple clouds actually work?",
    a: "You write one declarative blueprint. The Multi-Cloud Bay translates it into native primitives for AWS, GCP, Azure, or bare metal, then keeps every target reconciled to that single intent.",
  },
  {
    q: "What happens when demand spikes unexpectedly?",
    a: "Predictive autoscale reads demand curves before they crest and pre-warms capacity. If a true surge hits, reactive scaling backs it up so the gauge never redlines.",
  },
  {
    q: "Is our data secure and auditable?",
    a: "Every artifact is signed, every action is written to immutable audit rails, and the mesh defaults to zero-trust. Compliance evidence is exportable for SOC 2, ISO 27001, and HIPAA.",
  },
  {
    q: "Can I try it before committing?",
    a: "Yes — the Operator tier is free forever for up to 25 nodes, with full realtime telemetry and GitOps reconciliation. No card, no expiry.",
  },
]
