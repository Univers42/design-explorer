import {
  Rocket,
  Cpu,
  ShieldHalf,
  Radar,
  Orbit,
  Zap,
} from "lucide-react"

export const navLinks = [
  { label: "Story", href: "#story" },
  { label: "Investing", href: "#investing" },
  { label: "Building", href: "#building" },
  { label: "Advisory", href: "#advisory" },
] as const

export const stats = [
  { value: "2049", label: "Vision Horizon" },
  { value: "$340M", label: "Deployed Capital" },
  { value: "61", label: "Ventures Forged" },
  { value: "12yr", label: "Signal Track" },
] as const

export const features = [
  {
    icon: Rocket,
    title: "Velocity Capital",
    body: "Conviction checks for founders building the next decade. We move at the speed of the future, not the committee.",
  },
  {
    icon: Cpu,
    title: "Deep Compute",
    body: "Hands-on systems engineering — from silicon to orchestration. We ship infrastructure, not advice decks.",
  },
  {
    icon: Radar,
    title: "Signal Intelligence",
    body: "A retro-sensor array scanning frontier markets so you see the wave before it crests.",
  },
  {
    icon: ShieldHalf,
    title: "Founder Shield",
    body: "Operating cover for the hard quarters — hiring, narrative, defense. We hold the line with you.",
  },
  {
    icon: Orbit,
    title: "Network Gravity",
    body: "An orbit of operators, scientists, and builders pulled into your mission when it matters.",
  },
  {
    icon: Zap,
    title: "Zero-to-Launch",
    body: "Studio-grade sprints that turn a thesis into a shipping product in weeks, not roadmaps.",
  },
] as const

export const building = [
  {
    tag: "SIGNAL",
    title: "Nebula Compute",
    desc: "Distributed inference fabric for autonomous agents at planetary scale.",
    stat: "x14 throughput",
  },
  {
    tag: "ENERGY",
    title: "Helix Grid",
    desc: "Solid-state storage rewiring how cities buffer the sun after dark.",
    stat: "94% round-trip",
  },
  {
    tag: "BIO",
    title: "Cobalt Labs",
    desc: "Programmable proteins designed in-silico, manufactured in days.",
    stat: "40d → 4d",
  },
] as const

export const tiers = [
  {
    name: "Signal",
    price: "$0",
    cadence: "/ intro",
    blurb: "For founders at the spark.",
    features: ["Thesis review", "Intro to one partner", "Community access", "Quarterly briefings"],
    highlight: false,
    cta: "Send Signal",
  },
  {
    name: "Velocity",
    price: "$2M",
    cadence: "/ pre-seed",
    blurb: "Our most-deployed track.",
    features: [
      "Lead or co-lead check",
      "Weekly partner time",
      "Studio engineering sprint",
      "Hiring + narrative cover",
      "Full network gravity",
    ],
    highlight: true,
    cta: "Request Terms",
  },
  {
    name: "Orbit",
    price: "Custom",
    cadence: "/ scale",
    blurb: "For ventures bending the curve.",
    features: ["Growth syndicate", "Board operating partner", "Global expansion desk", "Secondaries support"],
    highlight: false,
    cta: "Open Channel",
  },
] as const

export const faqs = [
  {
    q: "What stage do you back?",
    a: "Pre-seed through Series A, with a soft spot for the truly early — a thesis, a prototype, and a founder who can see 2049.",
  },
  {
    q: "Do you only fund frontier tech?",
    a: "We fund the future in any form: compute, energy, bio, space, and the strange edges in between. If it bends the curve, send a signal.",
  },
  {
    q: "How fast do you move?",
    a: "First call to term sheet in under two weeks for ventures inside our thesis. We retro-engineer speed into everything we do.",
  },
  {
    q: "What does 'studio engineering' include?",
    a: "Our in-house crew embeds with you for a sprint — architecture, infra, and a shipping product at the end. No decks, real code.",
  },
] as const
