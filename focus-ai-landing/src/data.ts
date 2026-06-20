import {
  Brain,
  Waves,
  Timer,
  Sparkles,
  ShieldCheck,
  LineChart,
  type LucideIcon,
} from "lucide-react"

export const NAV = [
  { label: "Capabilities", href: "#capabilities" },
  { label: "Flow", href: "#flow" },
  { label: "Showcase", href: "#showcase" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
]

export const METRICS = [
  { value: "3.4x", label: "deeper focus blocks" },
  { value: "41 min", label: "saved per day" },
  { value: "92%", label: "fewer context switches" },
  { value: "1.2M", label: "flow states tracked" },
  { value: "<40 ms", label: "intent response" },
  { value: "24/7", label: "ambient coaching" },
]

export type Feature = {
  icon: LucideIcon
  title: string
  body: string
  accent: string
}

export const FEATURES: Feature[] = [
  {
    icon: Brain,
    title: "Intent sensing",
    body: "Focus AI reads your typing cadence, app rhythm and calendar to know — in real time — whether you're building momentum or bleeding it.",
    accent: "var(--color-volt)",
  },
  {
    icon: Waves,
    title: "Adaptive soundscapes",
    body: "Generative audio that moves with your heart rate, ramping into deep work and easing out before the burnout curve hits.",
    accent: "var(--color-cyan)",
  },
  {
    icon: Timer,
    title: "Kinetic timeboxing",
    body: "Blocks that breathe. Your day reflows as priorities shift, animating the next best move directly into view.",
    accent: "var(--color-magenta)",
  },
  {
    icon: ShieldCheck,
    title: "Noise firewall",
    body: "Silences pings, tabs and people-shaped interruptions during a flow window — and replays everything the instant you surface.",
    accent: "var(--color-lime)",
  },
  {
    icon: Sparkles,
    title: "Momentum nudges",
    body: "Micro-interventions timed to the millisecond: a pulse, a fade, a single line of guidance — never a wall of dashboards.",
    accent: "var(--color-volt)",
  },
  {
    icon: LineChart,
    title: "Flow analytics",
    body: "See your attention as living motion — when you peak, what breaks you, and how each week trends toward effortless focus.",
    accent: "var(--color-cyan)",
  },
]

export const STEPS = [
  {
    n: "01",
    title: "Sense",
    body: "Connect your tools in 30 seconds. Focus AI starts learning your attention signature immediately — no setup, no surveys.",
  },
  {
    n: "02",
    title: "Choreograph",
    body: "It composes your day into motion — sequencing deep work, breaks and shallow tasks around your real energy curve.",
  },
  {
    n: "03",
    title: "Flow",
    body: "You just work. The interface recedes, the noise drops away, and the next right thing animates gently into focus.",
  },
]

export const PLANS = [
  {
    name: "Spark",
    price: "$0",
    cadence: "forever",
    tagline: "For solo deep-workers getting started.",
    features: ["1 focus profile", "Adaptive soundscapes", "Daily flow recap", "Up to 3 connected apps"],
    cta: "Start free",
    featured: false,
  },
  {
    name: "Momentum",
    price: "$14",
    cadence: "per month",
    tagline: "For people who live in flow.",
    features: [
      "Unlimited focus profiles",
      "Kinetic timeboxing + reflow",
      "Noise firewall + replay",
      "Full flow analytics",
      "Calendar & device sync",
    ],
    cta: "Go Momentum",
    featured: true,
  },
  {
    name: "Studio",
    price: "$39",
    cadence: "per seat / mo",
    tagline: "For teams choreographing deep work.",
    features: [
      "Everything in Momentum",
      "Team flow heatmaps",
      "Shared focus windows",
      "Admin & SSO",
      "Priority motion support",
    ],
    cta: "Talk to us",
    featured: false,
  },
]

export const SHOWCASE = [
  { tag: "Live", title: "Attention canvas", body: "Your day rendered as motion — peaks, dips and momentum in one glance." },
  { tag: "Generative", title: "Soundscape engine", body: "Audio that recomposes itself around your physiology in real time." },
  { tag: "Real-time", title: "Reflow timeline", body: "Drag once; everything downstream re-choreographs instantly." },
]

export const FAQS = [
  {
    q: "Is Focus AI watching everything I do?",
    a: "No. Focus AI reads coarse signals — typing cadence, active-app rhythm, calendar shape — locally where possible. It never reads your content, and raw signals never leave your device unencrypted.",
  },
  {
    q: "Will all the motion be distracting?",
    a: "The opposite — that's the point. Motion is used to remove decisions, not add them. During a flow window the interface goes near-silent. And full prefers-reduced-motion support is built in.",
  },
  {
    q: "What can it connect to?",
    a: "Calendar, your editor and terminal, browser tabs, Slack and most notification sources. The Spark plan covers 3 connections; paid plans are unlimited.",
  },
  {
    q: "Can I use it with my team?",
    a: "Yes. The Studio plan adds shared focus windows, team flow heatmaps and SSO — so a whole team can protect deep work together without micromanaging.",
  },
  {
    q: "Does it work offline?",
    a: "Core sensing, soundscapes and timeboxing run fully offline. Analytics sync the next time you reconnect.",
  },
]
