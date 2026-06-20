import type { ComponentType } from "react"
import {
  Compass,
  LifeBuoy,
  MessageCircle,
  Search,
  Sparkles,
  Wrench,
} from "lucide-react"

export type Feature = {
  icon: ComponentType<{ className?: string }>
  title: string
  body: string
}

export const features: Feature[] = [
  {
    icon: Compass,
    title: "Find your way",
    body: "Smart suggestions surface the page you were actually after — no more dead ends.",
  },
  {
    icon: Search,
    title: "Search everything",
    body: "A soft, carved search well that scans docs, products and people in one keystroke.",
  },
  {
    icon: LifeBuoy,
    title: "Always a way back",
    body: "Every broken link routes home gracefully, so visitors never feel stranded.",
  },
  {
    icon: Sparkles,
    title: "Built to delight",
    body: "Tactile, sculpted surfaces make even an error page feel intentional and warm.",
  },
  {
    icon: Wrench,
    title: "Self-healing routes",
    body: "We watch your traffic and quietly redirect the paths people keep missing.",
  },
  {
    icon: MessageCircle,
    title: "Talk to a human",
    body: "Stuck for real? Grab a 30-minute chat and we'll map the way forward together.",
  },
]

export type Step = { n: string; title: string; body: string }

export const steps: Step[] = [
  {
    n: "01",
    title: "We catch the miss",
    body: "Every 404 is logged the instant it happens — what was requested, and from where.",
  },
  {
    n: "02",
    title: "We map the intent",
    body: "Nexto matches the broken path to the closest living page using your own sitemap.",
  },
  {
    n: "03",
    title: "We guide them home",
    body: "Visitors land on a soft, helpful screen with the right next step already teed up.",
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
    name: "Solo",
    price: "$0",
    cadence: "/forever",
    blurb: "For side-projects and personal sites that deserve a graceful miss.",
    features: ["1 site", "Soft 404 template", "Basic miss logging", "Community support"],
    cta: "Start free",
  },
  {
    name: "Studio",
    price: "$24",
    cadence: "/month",
    blurb: "For teams that want self-healing routes and a branded experience.",
    features: [
      "10 sites",
      "Custom neumorphic themes",
      "Self-healing redirects",
      "Intent analytics",
      "Priority support",
    ],
    cta: "Choose Studio",
    featured: true,
  },
  {
    name: "Scale",
    price: "$79",
    cadence: "/month",
    blurb: "For platforms with serious traffic and a zero-dead-end mandate.",
    features: [
      "Unlimited sites",
      "AI route mapping",
      "SLA & uptime guarantee",
      "SSO & roles",
      "Dedicated engineer",
    ],
    cta: "Choose Scale",
  },
]

export type Faq = { q: string; a: string }

export const faqs: Faq[] = [
  {
    q: "What exactly is a soft 404?",
    a: "It's an error page that helps instead of scolds. Nexto turns the standard dead end into a calm, guided screen that points visitors back to something useful.",
  },
  {
    q: "Will this slow my site down?",
    a: "No. Nexto ships a tiny static script and serves the 404 experience from the edge, so it adds no measurable load to your existing pages.",
  },
  {
    q: "Can I match my own brand?",
    a: "Yes. Every surface is themeable — colours, radius, depth and copy. The neumorphic look you see here is just our default starting point.",
  },
  {
    q: "How do self-healing routes work?",
    a: "We watch which broken paths get hit most, match them to live pages from your sitemap, and quietly add redirects so the same miss never happens twice.",
  },
  {
    q: "Do you offer a free plan?",
    a: "Always. The Solo plan is free forever for a single site, including the soft 404 template and basic miss logging.",
  },
]

export const stats = [
  { value: "62%", label: "fewer bounces from error pages" },
  { value: "1.4M", label: "misses recovered every month" },
  { value: "<40ms", label: "added to your page load" },
  { value: "4.9/5", label: "average customer rating" },
]
