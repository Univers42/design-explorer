import {
  Boxes,
  Cpu,
  GaugeCircle,
  Layers,
  Network,
  ShieldCheck,
  Workflow,
  Wrench,
} from "lucide-react"

export const NAV_LINKS = [
  { label: "Machines", href: "#machines" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Showcase", href: "#showcase" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
]

export const STATS = [
  { value: "99.2%", label: "Line uptime" },
  { value: "<40ms", label: "Cell latency" },
  { value: "12k+", label: "Cycles / hr" },
  { value: "48", label: "Plants live" },
]

export const CAPABILITIES = [
  {
    icon: Cpu,
    title: "Adaptive control core",
    body: "On-device inference tunes torque, speed and grip per part — no reprogramming when the product changes.",
    container: "primary",
  },
  {
    icon: Network,
    title: "Fleet orchestration",
    body: "Schedule, balance and fail-over across every cell from one tonal control plane built for the floor.",
    container: "tertiary",
  },
  {
    icon: ShieldCheck,
    title: "Safety-rated by design",
    body: "Cat. 3 PL d light curtains and zoned e-stops are first-class, not bolt-ons. Audited and logged.",
    container: "secondary",
  },
  {
    icon: GaugeCircle,
    title: "Live OEE telemetry",
    body: "Every machine streams availability, performance and quality so you see loss the second it appears.",
    container: "primary",
  },
  {
    icon: Workflow,
    title: "Recipe versioning",
    body: "Roll any cell forward or back to a known-good build. Diff recipes like code, deploy in seconds.",
    container: "tertiary",
  },
  {
    icon: Wrench,
    title: "Predictive service",
    body: "Bearing wear and thermal drift are flagged weeks ahead, with the right part shipped automatically.",
    container: "secondary",
  },
]

export const MACHINES = [
  {
    name: "Atria Cell M1",
    tag: "Assembly",
    icon: Boxes,
    reach: "900 mm",
    payload: "12 kg",
    blurb: "Compact six-axis assembly cell for high-mix benches and electronics lines.",
  },
  {
    name: "Atria Flow F3",
    tag: "Material handling",
    icon: Layers,
    reach: "1.6 m",
    payload: "60 kg",
    blurb: "Palletizing and case-pack mover with adaptive grip and dynamic stacking.",
  },
  {
    name: "Atria Forge H7",
    tag: "Heavy duty",
    icon: Wrench,
    reach: "2.8 m",
    payload: "210 kg",
    blurb: "Welding and press-tending heavyweight for automotive and metal fabrication.",
  },
]

export const STEPS = [
  {
    n: "01",
    title: "Map the line",
    body: "We model your cells, tact time and constraints into a digital twin before a single bolt moves.",
  },
  {
    n: "02",
    title: "Drop in a cell",
    body: "Machines arrive pre-commissioned. Anchor, power, network — running the same afternoon.",
  },
  {
    n: "03",
    title: "Teach by demo",
    body: "Guide the arm once. The control core generalises the motion across every variant of the part.",
  },
  {
    n: "04",
    title: "Scale the fleet",
    body: "Clone proven recipes to new cells and plants from the orchestration plane in a few clicks.",
  },
]

export const PRICING = [
  {
    name: "Pilot",
    price: "$3,900",
    cadence: "/ machine / mo",
    note: "One cell, fully managed",
    container: "secondary",
    features: [
      "1 Atria Cell M1",
      "Control core + telemetry",
      "Business-hours support",
      "Quarterly tuning visit",
    ],
    cta: "Start a pilot",
    featured: false,
  },
  {
    name: "Line",
    price: "$14,500",
    cadence: "/ line / mo",
    note: "Up to 6 cells orchestrated",
    container: "primary",
    features: [
      "Mixed machine fleet",
      "Fleet orchestration plane",
      "24/7 on-call engineers",
      "Predictive service + parts",
      "Recipe versioning & diff",
    ],
    cta: "Book a line review",
    featured: true,
  },
  {
    name: "Plant",
    price: "Custom",
    cadence: "tailored SLA",
    note: "Multi-line, multi-site",
    container: "tertiary",
    features: [
      "Unlimited cells & sites",
      "Dedicated reliability team",
      "On-prem control plane",
      "Custom safety certification",
    ],
    cta: "Talk to sales",
    featured: false,
  },
]

export const FAQS = [
  {
    q: "How fast can a machine be running on our floor?",
    a: "Cells ship pre-commissioned. After anchoring, power and a network drop, most customers run their first validated cycles the same afternoon — typically under four hours from crate to cycle.",
  },
  {
    q: "Do we need robotics engineers on staff?",
    a: "No. You teach a motion by demonstration once and the adaptive control core generalises it. Our engineers stay on-call, and predictive service handles maintenance scheduling for you.",
  },
  {
    q: "What about safety certification?",
    a: "Every Atria machine is safety-rated by design with Category 3 PL d light curtains, zoned e-stops and full event logging. We provide the audit package your inspectors need.",
  },
  {
    q: "Can it handle a high-mix, low-volume line?",
    a: "Yes — that is the core strength. The control core re-tunes torque, speed and grip per part with no reprogramming, so frequent product changeovers stay efficient.",
  },
  {
    q: "Is the control plane cloud or on-prem?",
    a: "Both. The Line plan runs a managed cloud control plane; the Plant plan can deploy entirely on-prem with the same tonal interface and full air-gapped operation.",
  },
]
