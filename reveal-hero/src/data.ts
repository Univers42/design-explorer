import {
  Moon,
  HeartPulse,
  Waves,
  Sparkles,
  Gauge,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react"

export const NAV_LINKS = [
  { label: "Device", href: "#hero" },
  { label: "Real Stories", href: "#stories" },
  { label: "Science", href: "#science" },
  { label: "Plans", href: "#plans" },
] as const

export type Feature = {
  icon: LucideIcon
  title: string
  body: string
  tint: string
}

export const FEATURES: Feature[] = [
  {
    icon: Moon,
    title: "Deep-sleep mapping",
    body: "A soft band reads your nights and surfaces the hidden hours your body actually rested.",
    tint: "var(--color-clay-violet-soft)",
  },
  {
    icon: HeartPulse,
    title: "Recovery score",
    body: "One squishy number, every morning. Know whether to push hard or take it easy.",
    tint: "var(--color-clay-pink-soft)",
  },
  {
    icon: Waves,
    title: "Stress waves",
    body: "Reveal the tension you carry through the day and the breath patterns that melt it.",
    tint: "var(--color-clay-sky)",
  },
  {
    icon: Gauge,
    title: "Readiness dial",
    body: "A tactile dial that fills as you recharge — pure dopamine when it hits full.",
    tint: "var(--color-clay-mint)",
  },
  {
    icon: Sparkles,
    title: "Gentle nudges",
    body: "Haptic taps, never alarms. Reveal Hero coaxes you toward better days, softly.",
    tint: "var(--color-clay-peach)",
  },
  {
    icon: ShieldCheck,
    title: "On-device privacy",
    body: "Your signals stay yours. Processed on the band, encrypted before it ever syncs.",
    tint: "var(--color-clay-lemon)",
  },
]

export const STORIES = [
  {
    name: "Mara K.",
    role: "marathoner",
    quote:
      "I thought I was sleeping fine. Reveal Hero showed me three broken nights I never felt — fixing them dropped my mile time by 40 seconds.",
    metric: "+22% deep sleep",
    color: "var(--color-clay-violet)",
  },
  {
    name: "Devon R.",
    role: "new parent",
    quote:
      "The recovery score is the only honest thing in my life right now. It tells me when to nap instead of pretending I'm fine.",
    metric: "−31% resting HR",
    color: "var(--color-clay-pink)",
  },
  {
    name: "Yuki T.",
    role: "founder",
    quote:
      "Stress waves caught a pattern at 4pm every day. One breathing routine later and my afternoons stopped imploding.",
    metric: "+1.4h calm time",
    color: "var(--color-clay-sky)",
  },
]

export const SCIENCE = [
  {
    stat: "94%",
    label: "agreement with clinical polysomnography on sleep staging",
  },
  { stat: "120Hz", label: "PPG sampling under the surface of your skin" },
  { stat: "7 days", label: "of battery on a single 90-minute charge" },
  { stat: "0", label: "data sold, ever — on-device by design" },
]

export type Plan = {
  name: string
  price: string
  cadence: string
  blurb: string
  perks: string[]
  featured?: boolean
  accent: string
}

export const PLANS: Plan[] = [
  {
    name: "Starter",
    price: "$0",
    cadence: "with any band",
    blurb: "Reveal the basics. Sleep, steps, and a daily readiness dial.",
    perks: ["Sleep & recovery score", "Readiness dial", "30-day history", "Haptic nudges"],
    accent: "var(--color-clay-sky)",
  },
  {
    name: "Hero",
    price: "$9",
    cadence: "per month",
    blurb: "The full reveal. Every signal, every insight, coached daily.",
    perks: [
      "Everything in Starter",
      "Stress wave mapping",
      "Unlimited history",
      "Personal AI coach",
      "Breath & focus sessions",
    ],
    featured: true,
    accent: "var(--color-clay-violet)",
  },
  {
    name: "Crew",
    price: "$19",
    cadence: "per month",
    blurb: "For households and teams who recover together.",
    perks: ["Everything in Hero", "Up to 6 members", "Shared challenges", "Priority support"],
    accent: "var(--color-clay-pink)",
  },
]

export const FAQS = [
  {
    q: "Does it really work without staring at an app?",
    a: "Yes. Reveal Hero is built around haptics and a single morning glance. The band taps you gently — you only open the app when you actually want the deeper picture.",
  },
  {
    q: "What's the 'reveal' in Reveal Hero?",
    a: "Most wearables bury your signals in dashboards. We surface only what changed and what to do about it — the rest stays hidden until you reach for it. Move the spotlight in the hero above to feel the idea.",
  },
  {
    q: "Is my health data private?",
    a: "Signals are processed on the band itself and encrypted before any sync. We never sell data. Export or delete everything in one tap.",
  },
  {
    q: "How long does the band last?",
    a: "Up to 7 days per charge, and a full charge takes about 90 minutes. The silicone band is swimproof to 50 meters.",
  },
  {
    q: "Can I cancel anytime?",
    a: "Of course. The Starter tier is free forever with any band, and paid plans cancel in one tap — no clay-footed retention flows.",
  },
]
