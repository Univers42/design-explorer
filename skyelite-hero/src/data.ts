import {
  Plane,
  ShieldCheck,
  Clock4,
  Wallet,
  Globe2,
  Users,
  Sparkles,
  Headphones,
  type LucideIcon,
} from "lucide-react"

export const NAV_LINKS = [
  { label: "Start", href: "#start" },
  { label: "Story", href: "#story" },
  { label: "Rates", href: "#rates" },
  { label: "Benefits", href: "#benefits" },
  { label: "FAQ", href: "#faq" },
]

export type Feature = {
  icon: LucideIcon
  title: string
  body: string
  tag: string
}

export const FEATURES: Feature[] = [
  {
    icon: Clock4,
    title: "Wheels up in 4 hours",
    body: "Request a jet and lift off the same morning. Our fleet positions across 1,400+ airports so the runway is always closer than you think.",
    tag: "On-demand",
  },
  {
    icon: Wallet,
    title: "Transparent flat rates",
    body: "One quoted price, all-in. No empty-leg surcharges, no fuel mark-ups, no surprise repositioning fees buried in the fine print.",
    tag: "No fine print",
  },
  {
    icon: ShieldCheck,
    title: "ARGUS Platinum safety",
    body: "Every aircraft and crew is independently audited to the industry's highest tier. Two pilots, current type-ratings, verified maintenance.",
    tag: "Audited",
  },
  {
    icon: Globe2,
    title: "Borderless reach",
    body: "Transcontinental and intercontinental cabins on tap — concierge handles customs, ground transfers and catering end to end.",
    tag: "Global",
  },
  {
    icon: Users,
    title: "A cabin that's yours",
    body: "Fly with up to 16 guests, your own catering and a layout configured before you board. The aircraft works around your day.",
    tag: "Private",
  },
  {
    icon: Headphones,
    title: "Human concierge, 24/7",
    body: "A dedicated aviation advisor on call around the clock — itinerary changes, last-minute legs and special requests, handled.",
    tag: "Always on",
  },
]

export type ProblemSolution = {
  problem: string
  solution: string
}

export const PROBLEM_SOLUTIONS: ProblemSolution[] = [
  {
    problem: "Charter quotes that balloon with hidden positioning and fuel fees.",
    solution: "Flat, all-inclusive pricing you approve before a single engine starts.",
  },
  {
    problem: "Membership deposits that lock six figures into one operator.",
    solution: "Pay-as-you-fly elite tiers with capital you can withdraw any time.",
  },
  {
    problem: "Apps that quote a price but make you call to actually book.",
    solution: "Live availability and instant confirmation, straight from the platform.",
  },
]

export type Tier = {
  name: string
  price: string
  cadence: string
  blurb: string
  features: string[]
  featured?: boolean
  cta: string
}

export const TIERS: Tier[] = [
  {
    name: "On-Demand",
    price: "$0",
    cadence: "membership / pay per leg",
    blurb: "For the occasional flyer who wants premium without commitment.",
    features: [
      "Flat per-leg pricing",
      "Light & midsize jets",
      "Standard 8h booking window",
      "Email + chat concierge",
    ],
    cta: "Get a quote",
  },
  {
    name: "Elite",
    price: "$2,400",
    cadence: "per month",
    blurb: "Our most popular tier — priority access, deeper rates, dedicated advisor.",
    features: [
      "Up to 18% off every leg",
      "Light → super-midsize fleet",
      "4-hour guaranteed availability",
      "Dedicated 24/7 advisor",
      "Complimentary catering",
    ],
    featured: true,
    cta: "Start Elite",
  },
  {
    name: "Signature",
    price: "Custom",
    cadence: "fractional / block hours",
    blurb: "For teams and families flying 50+ hours a year, fully bespoke.",
    features: [
      "Lowest guaranteed hourly rate",
      "Heavy & ultra-long-range jets",
      "2-hour availability worldwide",
      "Named account team",
      "Custom cabin & catering profile",
    ],
    cta: "Talk to us",
  },
]

export type Stat = { value: string; label: string }

export const STATS: Stat[] = [
  { value: "1,400+", label: "Airports served" },
  { value: "4 hrs", label: "Avg. wheels-up" },
  { value: "98.6%", label: "On-time departures" },
  { value: "24/7", label: "Human concierge" },
]

export type Step = { icon: LucideIcon; title: string; body: string }

export const STEPS: Step[] = [
  {
    icon: Sparkles,
    title: "Tell us your trip",
    body: "Route, dates, guests. The platform returns live aircraft options with all-in prices in seconds.",
  },
  {
    icon: Plane,
    title: "Pick your cabin",
    body: "Compare jets side by side — range, cabin height, baggage. Confirm instantly, no callback needed.",
  },
  {
    icon: ShieldCheck,
    title: "Just arrive & fly",
    body: "Curb-to-cabin in minutes. Your advisor handles catering, ground transfers and any change en route.",
  },
]

export const FAQS = [
  {
    q: "How quickly can I actually be in the air?",
    a: "For most major metros we guarantee wheels-up within 4 hours of confirmation, and Signature members within 2. Same-day morning departures are routine across our network of 1,400+ airports.",
  },
  {
    q: "Are the prices really all-inclusive?",
    a: "Yes. The quote you approve includes positioning, fuel, crew, landing fees and standard catering. The only items billed separately are bespoke catering upgrades and certain international handling fees, always shown before you confirm.",
  },
  {
    q: "Do I have to lock up a large deposit?",
    a: "No. On-Demand and Elite tiers are pay-as-you-fly with no escrow. Signature offers optional block hours, and any unused capital is fully refundable on 30 days' notice.",
  },
  {
    q: "How is safety verified?",
    a: "Every operator in our fleet holds ARGUS Platinum or Wyvern Wingman ratings. Aircraft maintenance, pilot type-ratings and crew rest are independently audited before each aircraft is offered on the platform.",
  },
  {
    q: "Can I change or cancel a booking?",
    a: "Elite and Signature members enjoy flexible changes up to 24 hours before departure. Your dedicated advisor can re-route, re-time or substitute aircraft, often without any change in price.",
  },
]
