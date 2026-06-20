import {
  Activity,
  Globe2,
  Layers,
  Radar,
  Sparkles,
  ShieldCheck,
  Telescope,
  Zap,
} from "lucide-react"

export const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "Showcase", href: "#showcase" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
] as const

export const STATS = [
  { value: "2.4B", label: "signals processed daily" },
  { value: "190+", label: "countries covered" },
  { value: "<40ms", label: "median latency" },
  { value: "99.99%", label: "uptime SLA" },
] as const

export const TRUSTED_BY = [
  "ORBITAL",
  "Helios",
  "NOVA LABS",
  "Stratus",
  "Quasar",
  "LUMEN",
  "Polaris",
  "Vanta",
]

export const FEATURES = [
  {
    icon: Radar,
    title: "Live event intelligence",
    desc: "Watch the world unfold in real time. Lumina fuses thousands of streams into one calm, glass-clear timeline.",
  },
  {
    icon: Telescope,
    title: "Cosmic-scale data",
    desc: "From breaking headlines to deep-space telemetry — query petabytes without ever leaving the workspace.",
  },
  {
    icon: Layers,
    title: "Layered workspaces",
    desc: "Translucent panes you can stack, peel and share. Context never disappears, it just floats behind the glass.",
  },
  {
    icon: Zap,
    title: "Instant insight",
    desc: "Ask in plain language. Lumina surfaces the answer, the source and the confidence in a single frosted card.",
  },
  {
    icon: ShieldCheck,
    title: "Encrypted by default",
    desc: "End-to-end encryption, SOC 2 Type II and regional data residency. Clarity you can trust with the boardroom.",
  },
  {
    icon: Globe2,
    title: "Global, by design",
    desc: "Edge nodes on every continent keep your team in sync — same view, same instant, anywhere on Earth.",
  },
] as const

export const SHOWCASE = [
  {
    icon: Activity,
    kicker: "Pulse",
    title: "A control room in your browser",
    desc: "Real-time dashboards rendered on frosted panels. Drag, pin and broadcast any view to the whole org in one click.",
  },
  {
    icon: Sparkles,
    kicker: "Lumina AI",
    title: "Your analyst that never sleeps",
    desc: "Natural-language briefings every morning, with every claim traced back to a verifiable source. No black boxes.",
  },
] as const

export const PRICING = [
  {
    name: "Explorer",
    price: "$0",
    period: "/mo",
    blurb: "For curious minds mapping the signal.",
    features: ["Up to 3 dashboards", "7-day history", "Community support", "Single workspace"],
    cta: "Start free",
    featured: false,
  },
  {
    name: "Studio",
    price: "$48",
    period: "/mo",
    blurb: "For teams turning signal into decisions.",
    features: [
      "Unlimited dashboards",
      "1-year history",
      "Lumina AI briefings",
      "Priority support",
      "5 workspaces",
    ],
    cta: "Start 14-day trial",
    featured: true,
  },
  {
    name: "Observatory",
    price: "Custom",
    period: "",
    blurb: "For organisations at cosmic scale.",
    features: [
      "Everything in Studio",
      "Unlimited history",
      "Dedicated edge nodes",
      "SSO & SCIM",
      "Data residency",
    ],
    cta: "Talk to sales",
    featured: false,
  },
] as const

export const FAQS = [
  {
    q: "What exactly does Lumina do?",
    a: "Lumina is a glassmorphic SaaS workspace that turns raw global signal — news, markets, telemetry, social — into clear, sourced insight your whole team can act on in real time.",
  },
  {
    q: "How fast is real time, really?",
    a: "Median end-to-end latency is under 40 milliseconds from ingest to your screen, thanks to edge nodes on every continent and an in-memory streaming core.",
  },
  {
    q: "Is my data secure?",
    a: "Yes. Everything is encrypted in transit and at rest, we are SOC 2 Type II certified, and Observatory customers can pin all data to a region of their choice.",
  },
  {
    q: "Can I try it before I pay?",
    a: "Absolutely. The Explorer tier is free forever, and Studio comes with a 14-day trial — no credit card required to start.",
  },
  {
    q: "Do you offer onboarding for teams?",
    a: "Studio and Observatory plans include guided onboarding, and Observatory adds a dedicated solutions architect for your rollout.",
  },
]

export const FOOTER_COLUMNS = [
  {
    title: "Product",
    links: ["Features", "Showcase", "Pricing", "Changelog", "Status"],
  },
  {
    title: "Company",
    links: ["About", "Careers", "Press", "Contact"],
  },
  {
    title: "Resources",
    links: ["Docs", "API", "Community", "Privacy", "Terms"],
  },
]
