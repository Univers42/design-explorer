import {
  PenTool,
  Gauge,
  GitBranch,
  Inbox,
  BarChart3,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react"

export const NAV_LINKS = [
  { label: "Workshop", href: "#features" },
  { label: "The Press", href: "#showcase" },
  { label: "Pricing", href: "#pricing" },
  { label: "Questions", href: "#faq" },
] as const

export type Feature = {
  icon: LucideIcon
  title: string
  body: string
}

export const FEATURES: Feature[] = [
  {
    icon: PenTool,
    title: "Letterpress Composer",
    body: "Set every campaign like type on a real press. Drag blocks onto the bed, ink them in your brand, pull a proof. What you compose is exactly what lands in the inbox.",
  },
  {
    icon: GitBranch,
    title: "Brass-Dial Automations",
    body: "Wire journeys with mechanical clarity. Turn the dials, set the triggers, and watch sequences fire on schedule — welcome series, win-backs and drip flows that never miss a beat.",
  },
  {
    icon: Inbox,
    title: "Deliverability Vault",
    body: "Bank-grade reputation tooling: warmed IP pools, SPF/DKIM keyed and sealed, and inbox-placement testing so your mail lands in primary, not promotions.",
  },
  {
    icon: BarChart3,
    title: "Leather-Bound Analytics",
    body: "Opens, clicks, revenue and list growth tooled into one ledger. Heatmaps show exactly where readers pressed, so every send teaches the next.",
  },
  {
    icon: Gauge,
    title: "Send-Time Governor",
    body: "A precision governor times each delivery to the moment each subscriber is most likely to open — measured per contact, across every time zone.",
  },
  {
    icon: ShieldCheck,
    title: "Stamped & Compliant",
    body: "One-click consent capture, double opt-in, and automatic GDPR and CAN-SPAM footers. Every list is stamped, dated and audit-ready.",
  },
]

export type Step = {
  n: string
  title: string
  body: string
}

export const STEPS: Step[] = [
  {
    n: "01",
    title: "Set the type",
    body: "Pull a template off the shelf or compose from raw blocks on the letterpress bed. Ink it in your palette.",
  },
  {
    n: "02",
    title: "Wire the dials",
    body: "Choose a trigger, set the cadence, and connect your audience segments with the brass automation dials.",
  },
  {
    n: "03",
    title: "Pull the lever",
    body: "Send now or let the governor pick the perfect moment. Then watch the ledger fill with opens, clicks and revenue.",
  },
]

export type Plan = {
  name: string
  blurb: string
  monthly: number
  yearly: number
  contacts: string
  features: string[]
  featured?: boolean
}

export const PLANS: Plan[] = [
  {
    name: "Apprentice",
    blurb: "For the solo maker pulling their first proofs.",
    monthly: 0,
    yearly: 0,
    contacts: "Up to 1,000 contacts",
    features: [
      "Letterpress composer",
      "3 automation dials",
      "Basic ledger analytics",
      "Postmark Forge stamp on footer",
    ],
  },
  {
    name: "Craftsman",
    blurb: "The full workshop for growing lists.",
    monthly: 39,
    yearly: 31,
    contacts: "Up to 25,000 contacts",
    features: [
      "Everything in Apprentice",
      "Unlimited automation dials",
      "Send-time governor",
      "Deliverability vault",
      "Leather-bound analytics",
      "Remove the stamp",
    ],
    featured: true,
  },
  {
    name: "Foundry",
    blurb: "Industrial-grade for teams and agencies.",
    monthly: 119,
    yearly: 95,
    contacts: "Unlimited contacts",
    features: [
      "Everything in Craftsman",
      "Dedicated warmed IP",
      "Team seats & roles",
      "Priority deliverability support",
      "Custom DKIM domains",
      "White-glove migration",
    ],
  },
]

export type Faq = {
  q: string
  a: string
}

export const FAQS: Faq[] = [
  {
    q: "Do I really compose emails like a printing press?",
    a: "The metaphor is the interface. You drag real blocks onto a press bed, ink them with your brand styles, and pull a proof that renders pixel-for-pixel across Gmail, Outlook, Apple Mail and mobile. It feels handcrafted because it is — but it exports clean, responsive HTML.",
  },
  {
    q: "How good is deliverability?",
    a: "The Deliverability Vault gives you warmed IP pools, automatic SPF/DKIM/DMARC alignment, and seed-list inbox placement testing before every send. Craftsman and Foundry plans average 99.2% inbox placement across the major providers.",
  },
  {
    q: "Can I import my existing list?",
    a: "Yes. Import a CSV, sync from Shopify, Stripe or your CRM, or use our API. We deduplicate, validate, and re-permission so your sender reputation stays pristine from the first send.",
  },
  {
    q: "Is there a free plan?",
    a: "The Apprentice plan is free forever for up to 1,000 contacts, with the full letterpress composer and three automation dials. No card required — start pulling proofs today.",
  },
  {
    q: "What happens if I cancel?",
    a: "You can export every campaign, contact and template at any time. Cancel in one click and keep read-only access to your ledger for 90 days. No lock-in, no destroyed archives.",
  },
]
