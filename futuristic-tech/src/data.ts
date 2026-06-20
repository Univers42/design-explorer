import {
  Cpu,
  Zap,
  ShieldHalf,
  Radar,
  Gauge,
  Orbit,
} from "lucide-react"

export const NAV_LINKS = [
  { label: "System", href: "#system" },
  { label: "Modules", href: "#modules" },
  { label: "Spectrum", href: "#spectrum" },
  { label: "License", href: "#license" },
  { label: "Comms", href: "#comms" },
]

export const FEATURES = [
  {
    icon: Cpu,
    title: "NEURO-CORE 9X",
    desc: "A 9-lattice photonic processor clocked at 12.8 THz. Runs your stack at the speed the year 1985 promised the future.",
    tag: "PROC",
    accent: "cyan" as const,
  },
  {
    icon: Zap,
    title: "FLUX REACTOR",
    desc: "Cold-fusion micro-cell delivers 400 hours of untethered uptime. No cords. No dock. No compromise.",
    tag: "PWR",
    accent: "pink" as const,
  },
  {
    icon: ShieldHalf,
    title: "AEGIS FIREWALL",
    desc: "Quantum-keyed perimeter that re-rolls every 40ms. Intrusions hit a wall that no longer exists.",
    tag: "SEC",
    accent: "blue" as const,
  },
  {
    icon: Radar,
    title: "SPECTRUM SENSE",
    desc: "Onboard array maps your environment in real time and tunes performance to ambient signal density.",
    tag: "SNS",
    accent: "cyan" as const,
  },
  {
    icon: Gauge,
    title: "OVERDRIVE BUS",
    desc: "Adaptive throughput pipeline. Burst to 9.6x baseline on demand, throttle to whisper-silence at idle.",
    tag: "BUS",
    accent: "pink" as const,
  },
  {
    icon: Orbit,
    title: "ORBIT SYNC",
    desc: "Mesh-link any NOVA unit on the grid. State, memory and identity travel with you across the network.",
    tag: "NET",
    accent: "blue" as const,
  },
]

export const SPECS = [
  { k: "CLOCK", v: "12.8 THz" },
  { k: "MEMORY", v: "1.2 PB" },
  { k: "UPTIME", v: "400 hr" },
  { k: "LATENCY", v: "0.4 ms" },
]

export const TIERS = [
  {
    name: "CADET",
    price: "$0",
    period: "/forever",
    blurb: "Boot the grid. Single-node access for solo operators.",
    features: ["1 NOVA node", "Spectrum Sense (lite)", "Community comms", "Standard overdrive"],
    cta: "Boot free",
    featured: false,
  },
  {
    name: "PILOT",
    price: "$48",
    period: "/cycle",
    blurb: "The deck for builders shipping at light-speed.",
    features: [
      "Unlimited NOVA nodes",
      "Full Spectrum Sense array",
      "Aegis Firewall pro",
      "9.6x Overdrive Bus",
      "Orbit Sync mesh",
    ],
    cta: "Engage pilot",
    featured: true,
  },
  {
    name: "FLEET",
    price: "Custom",
    period: "/org",
    blurb: "Command an entire fleet across the network.",
    features: ["Everything in Pilot", "Dedicated reactor cluster", "SLA 99.99 uptime", "On-grid solutions team"],
    cta: "Contact command",
    featured: false,
  },
]

export const FAQS = [
  {
    q: "What exactly is NOVA//DRIVE?",
    a: "A retro-futurist compute deck — part workstation, part power cell, part network node. It runs your whole stack untethered and links to any other NOVA unit on the grid.",
  },
  {
    q: "Is the Flux Reactor really cordless?",
    a: "Yes. The cold-fusion micro-cell holds 400 hours of continuous overdrive. You charge it once a fortnight and forget cords exist.",
  },
  {
    q: "How secure is the Aegis Firewall?",
    a: "Aegis re-rolls its quantum key every 40 milliseconds. By the time an intrusion maps the perimeter, that perimeter no longer exists.",
  },
  {
    q: "Can I link multiple units?",
    a: "Orbit Sync forms a mesh across every NOVA on your account. Memory, state and identity travel with you between decks instantly.",
  },
  {
    q: "What's the return policy?",
    a: "30 days, no questions, full refund. If the future you were promised doesn't arrive, you don't pay for it.",
  },
]
