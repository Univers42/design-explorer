import {
  Layers,
  ShieldCheck,
  Cpu,
  Network,
  Cloud,
  GitBranch,
  Gauge,
  LineChart,
} from "lucide-react"

export const NAV_LINKS = [
  { label: "HOME", href: "#home" },
  { label: "SOLUTIONS", href: "#solutions" },
  { label: "OUR TEAM", href: "#team" },
  { label: "NEWS", href: "#news" },
]

export const TRUSTED = ["FedEx", "amazon", "McKESSON", "pitney bowes"]

export const SOLUTIONS = [
  {
    icon: Layers,
    title: "IT Strategy & Architecture",
    body: "We map your stack across clear layers — from infrastructure to experience — so every decision compounds instead of colliding.",
    tag: "Strategy",
  },
  {
    icon: Cpu,
    title: "Custom Platform Engineering",
    body: "Bespoke technology platforms engineered for scale, built on modular layers your teams can own and extend.",
    tag: "Build",
  },
  {
    icon: Cloud,
    title: "Cloud & Modernization",
    body: "Lift legacy estates into composable, cloud-native layers with zero-downtime migration paths.",
    tag: "Cloud",
  },
  {
    icon: ShieldCheck,
    title: "Security & Compliance",
    body: "Defense-in-depth across every tier — identity, network, data — with SOC 2 and ISO 27001 alignment.",
    tag: "Secure",
  },
  {
    icon: Network,
    title: "Data & Integration",
    body: "Unify siloed systems into a single fabric so insight flows freely between every layer of the org.",
    tag: "Data",
  },
  {
    icon: GitBranch,
    title: "DevOps & Automation",
    body: "Ship faster with layered CI/CD, infrastructure-as-code and observability baked into the pipeline.",
    tag: "DevOps",
  },
]

export const STATS = [
  { value: "240+", label: "Enterprise platforms shipped" },
  { value: "99.99%", label: "Avg. platform uptime" },
  { value: "18yr", label: "In enterprise IT" },
  { value: "37", label: "Countries served" },
]

export const PROCESS = [
  {
    step: "01",
    icon: Gauge,
    title: "Assess",
    body: "We profile your current architecture layer by layer and surface the obstacles slowing growth.",
  },
  {
    step: "02",
    icon: Layers,
    title: "Architect",
    body: "A target operating model with cleanly separated planes — strategy, platform, data, security.",
  },
  {
    step: "03",
    icon: Cpu,
    title: "Build",
    body: "Cross-functional pods engineer the platform in elevated, independently shippable layers.",
  },
  {
    step: "04",
    icon: LineChart,
    title: "Scale",
    body: "We instrument, optimize and hand over a stack your teams can grow for years.",
  },
]

export const PLANS = [
  {
    name: "Advisory",
    price: "From $12k",
    cadence: "/ engagement",
    desc: "Strategy sprints and architecture reviews for teams charting their next move.",
    features: [
      "IT strategy roadmap",
      "Architecture assessment",
      "Cloud readiness review",
      "Executive workshops",
    ],
    featured: false,
  },
  {
    name: "Platform",
    price: "From $48k",
    cadence: "/ quarter",
    desc: "End-to-end delivery of a custom-built, layered technology platform.",
    features: [
      "Everything in Advisory",
      "Dedicated engineering pod",
      "Custom platform build",
      "DevOps & CI/CD setup",
      "Security hardening",
    ],
    featured: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    cadence: "/ contract",
    desc: "Multi-year transformation with embedded teams across your organization.",
    features: [
      "Everything in Platform",
      "Multi-region rollout",
      "24/7 managed operations",
      "Dedicated success lead",
      "Compliance program",
    ],
    featured: false,
  },
]

export const FAQS = [
  {
    q: "What makes NEXUS different from a typical IT consultancy?",
    a: "We treat your stack as a set of clearly separated layers — strategy, platform, data and security — so we can move fast in one plane without destabilizing the others. You get the velocity of a startup with the rigor of an enterprise partner.",
  },
  {
    q: "Do you build platforms or just advise?",
    a: "Both. Our advisory engagements set direction, and our engineering pods ship the actual custom-built platform. Most clients start with a strategy sprint and continue straight into delivery.",
  },
  {
    q: "How do you handle security and compliance?",
    a: "Defense-in-depth is built into every layer from day one. We align to SOC 2, ISO 27001 and industry-specific frameworks, and we run security hardening as a standing workstream, not an afterthought.",
  },
  {
    q: "Can you work with our existing teams and tools?",
    a: "Absolutely. We embed alongside your engineers, adopt your toolchain where it makes sense, and leave behind documentation and runbooks so your teams own the platform long after we roll off.",
  },
  {
    q: "How quickly can we get started?",
    a: "Most engagements kick off within two weeks of our first conversation. Reach out via the contact form and a strategy lead will schedule a discovery call.",
  },
]
