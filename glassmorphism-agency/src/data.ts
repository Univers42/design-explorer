import type { LucideIcon } from "lucide-react"
import {
  Sparkles,
  PenTool,
  Code2,
  Rocket,
  LineChart,
  ShieldCheck,
} from "lucide-react"

export const logos: { name: string; src: string }[] = [
  { name: "OpenAI", src: "https://html.tailus.io/blocks/customers/openai.svg" },
  { name: "Nvidia", src: "https://html.tailus.io/blocks/customers/nvidia.svg" },
  { name: "GitHub", src: "https://html.tailus.io/blocks/customers/github.svg" },
  { name: "Vercel", src: "https://html.tailus.io/blocks/customers/vercel.svg" },
  { name: "Nike", src: "https://html.tailus.io/blocks/customers/nike.svg" },
  { name: "Lemon Squeezy", src: "https://html.tailus.io/blocks/customers/lemonsqueezy.svg" },
  { name: "Laravel", src: "https://html.tailus.io/blocks/customers/laravel.svg" },
  { name: "Lilly", src: "https://html.tailus.io/blocks/customers/lilly.svg" },
]

export const services: { icon: LucideIcon; title: string; desc: string }[] = [
  {
    icon: PenTool,
    title: "Brand & Identity",
    desc: "Distinctive visual systems, logos and design languages that make founders unmistakable.",
  },
  {
    icon: Sparkles,
    title: "Product Design",
    desc: "End-to-end UX/UI for web and mobile — research-led, pixel-obsessed, conversion-driven.",
  },
  {
    icon: Code2,
    title: "Web Engineering",
    desc: "Blazing-fast React, Next.js and Tailwind builds that ship in weeks, not quarters.",
  },
  {
    icon: LineChart,
    title: "Growth & CRO",
    desc: "Landing pages and funnels tuned with experiments so the design actually grows revenue.",
  },
  {
    icon: Rocket,
    title: "MVP Sprints",
    desc: "From zero to a polished, investable product in a focused 4-week launch sprint.",
  },
  {
    icon: ShieldCheck,
    title: "Design Ops",
    desc: "Scalable component libraries and design systems your team can build on for years.",
  },
]

export const stats: { value: string; label: string }[] = [
  { value: "180+", label: "Products shipped" },
  { value: "4.9/5", label: "Client rating" },
  { value: "$420M", label: "Raised by clients" },
  { value: "11 yrs", label: "Crafting interfaces" },
]

export const work: {
  title: string
  category: string
  blurb: string
  from: string
  to: string
}[] = [
  {
    title: "Nebula Finance",
    category: "Fintech · Web App",
    blurb: "A glassy trading dashboard that lifted activation by 38%.",
    from: "#fa93fa",
    to: "#983ad6",
  },
  {
    title: "Pulse Health",
    category: "Healthcare · Mobile",
    blurb: "Calm, accessible care companion used by 200k patients.",
    from: "#c967e8",
    to: "#5b21b6",
  },
  {
    title: "Orbit Studio",
    category: "Creator Tools · SaaS",
    blurb: "Brand + product redesign ahead of a $20M Series A.",
    from: "#f472b6",
    to: "#7c3aed",
  },
  {
    title: "Atlas Logistics",
    category: "B2B · Platform",
    blurb: "Operations console that cut support tickets in half.",
    from: "#a855f7",
    to: "#6d28d9",
  },
]

export const process: { step: string; title: string; desc: string }[] = [
  {
    step: "01",
    title: "Discover",
    desc: "We dig into your goals, users and market to find the sharpest angle.",
  },
  {
    step: "02",
    title: "Design",
    desc: "Rapid concepts to high-fidelity prototypes, reviewed together every week.",
  },
  {
    step: "03",
    title: "Build",
    desc: "Production-grade engineering with the design baked into a clean system.",
  },
  {
    step: "04",
    title: "Grow",
    desc: "We measure, iterate and optimize so the work keeps compounding.",
  },
]

export const pricing: {
  name: string
  price: string
  cadence: string
  desc: string
  features: string[]
  featured?: boolean
  cta: string
}[] = [
  {
    name: "Sprint",
    price: "$6k",
    cadence: "per project",
    desc: "A focused engagement to ship one high-impact landing page or feature.",
    features: [
      "1 landing page or flow",
      "Custom design + build",
      "2 revision rounds",
      "2-week delivery",
    ],
    cta: "Book a sprint",
  },
  {
    name: "Partner",
    price: "$12k",
    cadence: "per month",
    desc: "A dedicated design + engineering pod working as an extension of your team.",
    features: [
      "Dedicated designer + dev",
      "Unlimited requests (1 at a time)",
      "Weekly strategy calls",
      "Design system included",
      "Slack collaboration",
    ],
    featured: true,
    cta: "Start partnership",
  },
  {
    name: "Scale",
    price: "Custom",
    cadence: "tailored",
    desc: "Full product teams for ambitious roadmaps and complex platforms.",
    features: [
      "Multi-person squad",
      "Product + brand + growth",
      "Dedicated PM",
      "SLA & priority support",
    ],
    cta: "Talk to us",
  },
]

export const faqs: { q: string; a: string }[] = [
  {
    q: "How fast can you start?",
    a: "Most engagements kick off within a week. Sprints can often start in 2–3 days once scope is confirmed.",
  },
  {
    q: "Do you work with early-stage startups?",
    a: "Absolutely — a big chunk of our work is helping founders go from idea to a fundable, beautiful product.",
  },
  {
    q: "Who owns the work?",
    a: "You do, fully. All design files, source code and assets are handed over with no strings attached.",
  },
  {
    q: "Can you work with our existing team?",
    a: "Yes. We plug into your Slack, Linear and repos and operate as a seamless extension of your team.",
  },
  {
    q: "What if I'm not happy?",
    a: "Partner plans are month-to-month and you can pause or cancel anytime. We iterate until it's right.",
  },
]
