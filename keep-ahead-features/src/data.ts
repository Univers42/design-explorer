import {
  Zap,
  Brain,
  Compass,
  Rss,
  Radar,
  Sparkles,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"

export type Feature = {
  icon: LucideIcon
  tone: "cyan" | "violet" | "magenta"
  title: string
  desc: string
  link: string
}

/** Core "How We Keep You Ahead" feature cards (from spec). */
export const features: Feature[] = [
  {
    icon: Zap,
    tone: "cyan",
    title: "Daily Signal Briefs",
    desc: "A 5-minute brief lands every morning — the launches, papers and moves that actually matter, distilled and ranked by impact.",
    link: "See today's brief",
  },
  {
    icon: Brain,
    tone: "violet",
    title: "Deep Expert Insights",
    desc: "Long-form teardowns from practitioners who ship. Understand the why behind each shift, not just the headline.",
    link: "Read the deep dives",
  },
  {
    icon: Compass,
    tone: "magenta",
    title: "Your Personal Edge",
    desc: "Tell us your stack and goals; we tune every feed, alert and recommendation to the advantages that move your work forward.",
    link: "Tune your feed",
  },
]

export type Pillar = {
  icon: LucideIcon
  label: string
  text: string
}

export const pillars: Pillar[] = [
  {
    icon: Rss,
    label: "Always-on coverage",
    text: "We watch 1,200+ sources around the clock so a breakthrough never slips past you.",
  },
  {
    icon: Radar,
    label: "Signal over noise",
    text: "Our models score relevance against your profile — you see the 2% that changes things.",
  },
  {
    icon: Sparkles,
    label: "Built for action",
    text: "Every insight ships with a 'what to do next' so reading turns into momentum.",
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
    name: "Pulse",
    price: "$0",
    cadence: "/forever",
    blurb: "The daily brief, free for everyone keeping pace.",
    features: [
      "Daily Signal Brief",
      "Weekly trend recap",
      "Public model leaderboard",
      "Web reader",
    ],
    cta: "Start free",
  },
  {
    name: "Edge",
    price: "$18",
    cadence: "/month",
    blurb: "For builders who need to be first, not informed.",
    features: [
      "Everything in Pulse",
      "Deep expert insights",
      "Personalised feed & alerts",
      "Real-time launch radar",
      "Saved playbooks",
    ],
    cta: "Get the Edge",
    featured: true,
  },
  {
    name: "Vanguard",
    price: "$49",
    cadence: "/month",
    blurb: "Team intelligence for orgs that must stay ahead.",
    features: [
      "Everything in Edge",
      "Up to 10 seats",
      "Slack & API delivery",
      "Custom watchlists",
      "Priority analyst access",
    ],
    cta: "Talk to us",
  },
]

export type Faq = { q: string; a: string }

export const faqs: Faq[] = [
  {
    q: "How is Keep Ahead different from a newsletter?",
    a: "Newsletters push the same edition to everyone. Keep Ahead scores every story against your stack and goals, then assembles a brief built only for you — and pairs it with a clear next action.",
  },
  {
    q: "Where do your signals come from?",
    a: "We continuously monitor 1,200+ sources: papers, repos, release notes, regulatory filings, founder posts and more. Our models rank them for relevance before a single one reaches your feed.",
  },
  {
    q: "Can I try it before paying?",
    a: "Yes. The Pulse plan is free forever and includes the daily brief. Upgrade to Edge any time for personalised feeds, deep insights and real-time radar.",
  },
  {
    q: "How much time does it actually save?",
    a: "Members tell us they reclaim 4-6 hours a week. Instead of scanning dozens of feeds, you read one ranked brief and act on what matters.",
  },
]

export const tickerItems = [
  "GPT-class release",
  "open-weights drop",
  "agent frameworks",
  "inference pricing",
  "robotics",
  "regulation",
  "fine-tuning",
  "vector search",
  "evals & safety",
  "multimodal",
  "hardware",
  "funding rounds",
]
