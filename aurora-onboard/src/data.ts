import {
  Sparkles,
  Rocket,
  Cpu,
  ShieldCheck,
  Palette,
  Zap,
  Globe2,
  type LucideIcon,
} from "lucide-react"

export const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "Phases", href: "#phases" },
  { label: "Plans", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
] as const

export type Feature = { icon: LucideIcon; title: string; body: string; tint: string }

export const FEATURES: Feature[] = [
  {
    icon: Rocket,
    title: "Instant boot",
    body: "Spin up a fully wired studio in under 90 seconds. No setup wizard hell, just go.",
    tint: "#ff4ecd",
  },
  {
    icon: Cpu,
    title: "Smart presets",
    body: "Aurora auto-detects your stack and ships sane defaults you can override later.",
    tint: "#00f0ff",
  },
  {
    icon: ShieldCheck,
    title: "Locked & loaded",
    body: "SSO, 2FA and per-seat permissions baked in from the very first byte.",
    tint: "#5cffd6",
  },
  {
    icon: Palette,
    title: "Skin it",
    body: "Theme tokens, chrome accents and neon trims — make the space unmistakably yours.",
    tint: "#9d4bff",
  },
  {
    icon: Zap,
    title: "Realtime sync",
    body: "Every teammate sees changes the moment you hit save. Buttery, conflict-free.",
    tint: "#ff69b4",
  },
  {
    icon: Globe2,
    title: "Edge everywhere",
    body: "Served from 30+ regions so your space loads fast wherever the crew logs in.",
    tint: "#00f0ff",
  },
]

export type Phase = { n: string; title: string; body: string }

export const PHASES: Phase[] = [
  {
    n: "01",
    title: "Register your identity",
    body: "Claim your handle and lock the front door. Email or one-tap social, your call.",
  },
  {
    n: "02",
    title: "Configure your studio",
    body: "Pick a template, wire your tools, and set the vibe with theme tokens.",
  },
  {
    n: "03",
    title: "Finalize your profile",
    body: "Invite the crew, drop an avatar, and flip the switch to go live.",
  },
]

export type Plan = {
  name: string
  price: string
  cadence: string
  blurb: string
  perks: string[]
  featured?: boolean
  cta: string
}

export const PLANS: Plan[] = [
  {
    name: "Starter",
    price: "$0",
    cadence: "forever",
    blurb: "Boot a solo space and kick the tyres.",
    perks: ["1 studio", "Up to 3 seats", "Community support", "Aurora theme tokens"],
    cta: "Boot free",
  },
  {
    name: "Crew",
    price: "$24",
    cadence: "per seat / mo",
    blurb: "For squads that ship loud and ship often.",
    perks: [
      "Unlimited studios",
      "SSO + 2FA",
      "Realtime sync",
      "Priority chat support",
      "Custom chrome skins",
    ],
    featured: true,
    cta: "Start Crew",
  },
  {
    name: "Hyperdrive",
    price: "$59",
    cadence: "per seat / mo",
    blurb: "Edge everything, governance, the works.",
    perks: [
      "Everything in Crew",
      "Edge in 30+ regions",
      "Audit log + SCIM",
      "Dedicated success pod",
      "99.99% uptime SLA",
    ],
    cta: "Go Hyperdrive",
  },
]

export const FAQS: { q: string; a: string }[] = [
  {
    q: "What exactly is Aurora Onboard?",
    a: "It's the fastest path from sign-up to a live, configured workspace. Three glossy phases — register, configure, finalize — and you're shipping.",
  },
  {
    q: "Do I need a credit card to start?",
    a: "Nope. The Starter plan is free forever and never asks for a card. Upgrade only when your crew outgrows it.",
  },
  {
    q: "Can I bring my own SSO provider?",
    a: "Absolutely. Crew and Hyperdrive support SAML / OIDC SSO plus 2FA out of the box, configurable in the studio settings.",
  },
  {
    q: "How long does onboarding take?",
    a: "Most teams are fully live in under five minutes. The smart presets do the boring parts for you.",
  },
  {
    q: "Is my data safe?",
    a: "Encrypted in transit and at rest, with per-seat permissions and an audit trail on higher tiers. Security ships on day one, not as an add-on.",
  },
]
