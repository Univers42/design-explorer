import {
  Zap,
  ShieldCheck,
  Network,
  Gauge,
  Boxes,
  Infinity as InfinityIcon,
} from "lucide-react"

export const navLinks = [
  { label: "Get Started", href: "#start" },
  { label: "Developers", href: "#developers" },
  { label: "Features", href: "#features" },
  { label: "Resources", href: "#resources" },
]

export const features = [
  {
    icon: Gauge,
    title: "Sub-Second Finality",
    desc: "Transactions settle in real time so creators move with purpose, never waiting on the chain to catch up.",
    accent: "cyan" as const,
  },
  {
    icon: ShieldCheck,
    title: "Resilient by Design",
    desc: "Battle-tested consensus and audited contracts keep your experiences online through any storm.",
    accent: "pink" as const,
  },
  {
    icon: Network,
    title: "Real-Time Connections",
    desc: "Stream state across nodes and clients with a fabric built for seamless, multiplayer Web3.",
    accent: "purple" as const,
  },
  {
    icon: Zap,
    title: "Feeless Throughput",
    desc: "A resource model that scales with you — power millions of micro-interactions without gas anxiety.",
    accent: "mint" as const,
  },
  {
    icon: Boxes,
    title: "Composable Modules",
    desc: "Drop in identity, payments and storage primitives. Build the future like stacking neon bricks.",
    accent: "cyan" as const,
  },
  {
    icon: InfinityIcon,
    title: "Infinite Scale",
    desc: "Horizontal sharding that grows with demand, from a weekend drop to a planetary launch.",
    accent: "pink" as const,
  },
]

export const stats = [
  { value: "0.4s", label: "Block Finality" },
  { value: "12M+", label: "Daily Actions" },
  { value: "99.99%", label: "Uptime" },
  { value: "$0.00", label: "Avg Fee" },
]

export const steps = [
  {
    no: "01",
    title: "Plug In",
    desc: "Connect with the EOS SDK in minutes. One key, one endpoint, zero boilerplate.",
  },
  {
    no: "02",
    title: "Build the Vibe",
    desc: "Compose modules into experiences — mint, stream, settle and connect in real time.",
  },
  {
    no: "03",
    title: "Ship to the Future",
    desc: "Deploy globally on resilient infra and watch it scale at the speed of experience.",
  },
]

export const tiers = [
  {
    name: "Explorer",
    price: "Free",
    blurb: "For solo creators testing the waters.",
    features: [
      "1 project",
      "100k actions / mo",
      "Community RPC",
      "Core SDK access",
    ],
    cta: "Start Free",
    featured: false,
  },
  {
    name: "Creator",
    price: "$49",
    period: "/mo",
    blurb: "For teams shipping real experiences.",
    features: [
      "Unlimited projects",
      "10M actions / mo",
      "Dedicated RPC nodes",
      "Real-time websockets",
      "Priority support",
    ],
    cta: "Join Waitlist",
    featured: true,
  },
  {
    name: "Studio",
    price: "Custom",
    blurb: "For platforms operating at planetary scale.",
    features: [
      "Custom throughput",
      "Private sharding",
      "SLA + on-call",
      "White-glove onboarding",
    ],
    cta: "Talk to Us",
    featured: false,
  },
]

export const faqs = [
  {
    q: "What exactly is EOS?",
    a: "EOS is the base layer for Web3 creators — a high-throughput, real-time blockchain platform engineered for resilience, speed and scale so you can build seamless on-chain experiences.",
  },
  {
    q: "When does early access open?",
    a: "Early access is available from May 1, 2026. Join the waitlist and we'll send your developer keys the moment your slot unlocks.",
  },
  {
    q: "Do my users pay gas fees?",
    a: "Our resource model abstracts gas away from end users. You can sponsor actions so your audience experiences Web3 without a wallet-fee tax on every tap.",
  },
  {
    q: "Which languages and SDKs are supported?",
    a: "First-class SDKs for TypeScript, Rust and Go, plus REST and websocket endpoints. If you can call an API, you can build on EOS.",
  },
  {
    q: "Is it production ready?",
    a: "The network runs audited consensus with 99.99% uptime in testnet. Mainnet hardening lands alongside the public launch in 2026.",
  },
]

export const partners = [
  "NEONLABS",
  "RETROWAVE",
  "PIXELDAO",
  "SYNTH.FI",
  "VOID PROTOCOL",
  "HOLOGRID",
  "CHROMECHAIN",
]
