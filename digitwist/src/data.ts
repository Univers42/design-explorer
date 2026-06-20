import {
  Sparkles,
  Gauge,
  Search,
  Layers,
  Wand2,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react"

export type Feature = {
  icon: LucideIcon
  title: string
  body: string
  channel: "r" | "g" | "b"
}

export const features: Feature[] = [
  {
    icon: Wand2,
    title: "Prompt to live site",
    body: "Describe the brand in one sentence. DigiTwist generates copy, layout, and a deployable build in seconds.",
    channel: "r",
  },
  {
    icon: Gauge,
    title: "Ships in seconds",
    body: "Edge-rendered output with a perfect Lighthouse profile out of the box. No build babysitting.",
    channel: "b",
  },
  {
    icon: Search,
    title: "SEO baked in",
    body: "Structured data, semantic markup, sitemaps, and meta tags written for you — ready to rank.",
    channel: "g",
  },
  {
    icon: Layers,
    title: "Component memory",
    body: "Your design system is learned, not pasted. Every regeneration stays on-brand and on-grid.",
    channel: "r",
  },
  {
    icon: Sparkles,
    title: "Motion that converts",
    body: "Tasteful interactions and micro-animations generated to fit the page, never bolted on.",
    channel: "b",
  },
  {
    icon: ShieldCheck,
    title: "Yours, exportable",
    body: "Eject clean React + Tailwind any time. No lock-in, no proprietary runtime, no surprises.",
    channel: "g",
  },
]

export type Step = { n: string; title: string; body: string }

export const steps: Step[] = [
  {
    n: "01",
    title: "Twist a prompt",
    body: "Type what you want. Pick a vibe. DigiTwist drafts the whole site structure instantly.",
  },
  {
    n: "02",
    title: "Refine in the canvas",
    body: "Nudge sections, swap palettes, regenerate any block. Direct edits and AI edits coexist.",
  },
  {
    n: "03",
    title: "Publish anywhere",
    body: "One click to a global CDN, a custom domain, or an exported codebase. Live in under a minute.",
  },
]

export type Plan = {
  name: string
  price: string
  cadence: string
  blurb: string
  features: string[]
  cta: string
  featured?: boolean
}

export const plans: Plan[] = [
  {
    name: "Spark",
    price: "$0",
    cadence: "/forever",
    blurb: "For experiments and one-off ideas.",
    features: ["3 generated sites", "DigiTwist subdomain", "Community templates", "Export to React"],
    cta: "Start free",
  },
  {
    name: "Studio",
    price: "$29",
    cadence: "/month",
    blurb: "For makers shipping real products.",
    features: [
      "Unlimited sites",
      "Custom domains + SSL",
      "Component memory",
      "Priority generation",
      "Analytics + SEO suite",
    ],
    cta: "Start building",
    featured: true,
  },
  {
    name: "Signal",
    price: "$99",
    cadence: "/month",
    blurb: "For teams and agencies at scale.",
    features: [
      "Everything in Studio",
      "Brand kits + roles",
      "API + CI export",
      "SSO & audit logs",
      "Dedicated support",
    ],
    cta: "Talk to sales",
  },
]

export type Faq = { q: string; a: string }

export const faqs: Faq[] = [
  {
    q: "How fast is 'in seconds', really?",
    a: "A first publishable draft lands in 8–15 seconds depending on scope. Regenerating a single section is near-instant.",
  },
  {
    q: "Can I edit the output by hand?",
    a: "Yes. Every block is directly editable in the canvas, and you can eject clean React + Tailwind whenever you like.",
  },
  {
    q: "Is the generated site actually SEO-ready?",
    a: "Each page ships with semantic HTML, Open Graph + Twitter cards, JSON-LD structured data, and a generated sitemap.",
  },
  {
    q: "Do you lock me into a runtime?",
    a: "Never. DigiTwist outputs standard React + Tailwind. Host it with us, on Vercel, on your own box — your call.",
  },
  {
    q: "What about brand consistency?",
    a: "Component memory learns your tokens, type, and spacing so every regeneration stays on-brand and on-grid.",
  },
]

export const stats = [
  { value: "8s", label: "to first draft" },
  { value: "100", label: "Lighthouse target" },
  { value: "40k+", label: "sites generated" },
  { value: "0", label: "lines of lock-in" },
]

export const logos = [
  "NOVA",
  "HELIX",
  "QUANTA",
  "VERGE",
  "ORBIT",
  "PRISMA",
  "FLUX",
  "ZENITH",
]
