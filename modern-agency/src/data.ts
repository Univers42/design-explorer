import {
  Sparkles,
  Layers,
  Compass,
  Rocket,
  Gauge,
  ShieldCheck,
} from "lucide-react"

export const navLinks = [
  { label: "Projects", href: "#projects" },
  { label: "Studio", href: "#studio" },
  { label: "Journal", href: "#journal" },
  { label: "Connect", href: "#connect" },
]

export const capabilities = [
  {
    icon: Compass,
    title: "Brand strategy",
    body: "Positioning, narrative and naming that give your category a centre of gravity.",
  },
  {
    icon: Layers,
    title: "Product design",
    body: "Interfaces engineered for clarity, designed to feel inevitable on every screen.",
  },
  {
    icon: Sparkles,
    title: "Motion & art direction",
    body: "Aurora-grade visuals, generative gradients and motion systems that breathe.",
  },
  {
    icon: Rocket,
    title: "Launch engineering",
    body: "Production-ready React, shipped on infra that scales the night you go live.",
  },
  {
    icon: Gauge,
    title: "Growth experiments",
    body: "Conversion sprints, instrumentation and iteration loops that compound.",
  },
  {
    icon: ShieldCheck,
    title: "Design ops",
    body: "Living systems, tokens and governance so your team moves fast without drift.",
  },
]

export const projects = [
  {
    name: "Halo Finance",
    tag: "Fintech / Rebrand",
    blurb: "A luminous identity and dashboard that lifted activation by 41%.",
    metric: "+41% activation",
    palette: ["#3a7bff", "#8b5cff"],
  },
  {
    name: "Nebula Health",
    tag: "Healthcare / Product",
    blurb: "Patient platform redesigned around calm, glassy, aurora-soft surfaces.",
    metric: "4.9 app rating",
    palette: ["#21e6c1", "#3a7bff"],
  },
  {
    name: "Prism Retail",
    tag: "Commerce / Launch",
    blurb: "Headless storefront launched in six weeks, sold out in eleven hours.",
    metric: "11h sell-out",
    palette: ["#ff3ea5", "#8b5cff"],
  },
  {
    name: "Aurora Mobility",
    tag: "Mobility / Motion",
    blurb: "Generative brand system and in-car HMI for an electric flagship.",
    metric: "2.1M reach",
    palette: ["#ffb347", "#ff3ea5"],
  },
]

export const stats = [
  { value: "120+", label: "brands launched" },
  { value: "14", label: "design awards" },
  { value: "41M", label: "users reached" },
  { value: "9yrs", label: "in the studio" },
]

export const process = [
  {
    step: "01",
    title: "Immerse",
    body: "We embed with your team, audit the landscape and find the unfair angle.",
  },
  {
    step: "02",
    title: "Compose",
    body: "Strategy becomes systems — brand, product and motion designed in concert.",
  },
  {
    step: "03",
    title: "Illuminate",
    body: "We engineer, polish and launch, then iterate on real-world signal.",
  },
]

export const plans = [
  {
    name: "Sprint",
    price: "$9k",
    cadence: "/ 2 weeks",
    tagline: "A focused burst for a single surface.",
    features: ["1 product surface", "Aurora design system starter", "2 design directions", "Async daily updates"],
    highlight: false,
  },
  {
    name: "Studio",
    price: "$24k",
    cadence: "/ month",
    tagline: "Your fractional design & build team.",
    features: ["End-to-end product design", "Full motion system", "Front-end engineering", "Weekly strategy calls", "Unlimited revisions"],
    highlight: true,
  },
  {
    name: "Flagship",
    price: "Let's talk",
    cadence: "",
    tagline: "Category-defining, multi-quarter partnership.",
    features: ["Dedicated pod", "Brand + product + growth", "On-site workshops", "Executive narrative", "Priority everything"],
    highlight: false,
  },
]

export const faqs = [
  {
    q: "What does an engagement with Axion look like?",
    a: "We start with a one-week immersion sprint, align on outcomes, then run in two-week cycles with continuous demos. You always have a live build to react to — never a slide deck pretending to be a product.",
  },
  {
    q: "Do you only design, or do you ship code too?",
    a: "Both. Most of our pods pair designers with React engineers, so the aurora gradients you approve in Figma are the same ones running in production — pixel for pixel.",
  },
  {
    q: "How fast can we launch?",
    a: "A focused landing experience can go live in two weeks. A full product surface typically runs four to six. We scope ruthlessly so the first version ships, then we iterate.",
  },
  {
    q: "Can you work with our existing design system?",
    a: "Absolutely. We extend and elevate what you have, or build a token-driven Aurora system from scratch — whichever gets your team moving faster with less drift.",
  },
]
