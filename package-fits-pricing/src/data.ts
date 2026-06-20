import {
  Gauge,
  Rocket,
  Sparkles,
  Target,
  Timer,
  Users,
  ShieldCheck,
  TrendingUp,
} from "lucide-react"

export type BillingMode = "hourly" | "project"

export interface PlanFeature {
  label: string
}

export interface Plan {
  id: string
  name: string
  tagline: string
  /** price string keyed by billing mode */
  price: Record<BillingMode, string>
  unit: Record<BillingMode, string>
  features: string[]
  cta: string
  popular?: boolean
}

export const plans: Plan[] = [
  {
    id: "product-design",
    name: "Product Design",
    tagline: "For one focused build",
    price: { hourly: "$75", project: "$3,900" },
    unit: { hourly: "/ hour", project: "/ sprint" },
    features: [
      "Experienced senior designer",
      "Fast 48-hour delivery",
      "Conversion-focused screens",
      "Tailored design strategy",
    ],
    cta: "Start with Design",
    popular: false,
  },
  {
    id: "growth-partner",
    name: "Growth Partner",
    tagline: "For teams that need to convert",
    price: { hourly: "$120", project: "$7,400" },
    unit: { hourly: "/ hour", project: "/ month" },
    features: [
      "Everything in Product Design",
      "A/B-test-ready variants",
      "Funnel & landing-page audit",
      "Weekly conversion reporting",
      "Priority Slack channel",
    ],
    cta: "Book a Strategy Call",
    popular: true,
  },
]

export const trustLogos = [
  "Northwind",
  "Lumen",
  "Cedar & Co",
  "Postmark",
  "Vela",
  "Brightline",
  "Atlas",
  "Foundry",
]

export const stats = [
  { value: "2,300+", label: "teams shipped", icon: Users },
  { value: "+38%", label: "avg. lift in signups", icon: TrendingUp },
  { value: "48h", label: "first delivery", icon: Timer },
  { value: "4.9/5", label: "client rating", icon: Sparkles },
]

export const whyPoints = [
  {
    icon: Target,
    title: "Conversion is the brief",
    body: "Every screen is designed around one decisive action. We remove friction, not just pixels.",
  },
  {
    icon: Gauge,
    title: "Shipped, not deliberated",
    body: "First usable delivery in 48 hours. You see momentum on day two, not month two.",
  },
  {
    icon: ShieldCheck,
    title: "Backed by a guarantee",
    body: "If the redesign doesn't beat your current page in 30 days, the next sprint is on us.",
  },
  {
    icon: Rocket,
    title: "Built to be A/B-tested",
    body: "Variants ship test-ready so your growth team can validate the lift, not guess at it.",
  },
]

export const testimonials = [
  {
    quote:
      "Tilt rebuilt our pricing page and signups jumped 41% in three weeks. The clearest ROI we've had on design.",
    name: "Maya Okonkwo",
    role: "Head of Growth, Lumen",
  },
  {
    quote:
      "Fast, sharp, and obsessed with the number that matters. We booked the Growth Partner plan and never looked back.",
    name: "Daniel Reyes",
    role: "Founder, Cedar & Co",
  },
  {
    quote:
      "They treated our funnel like a conversion machine. Done-right, on time, and it actually moved revenue.",
    name: "Priya Nair",
    role: "VP Product, Brightline",
  },
]

export const faqs = [
  {
    q: "Which package should I start with?",
    a: "If you have a single, well-scoped build (a dashboard, an app, a landing page), start with Product Design. If you need ongoing conversion work and reporting across a funnel, Growth Partner is the better fit — and it's our most popular plan.",
  },
  {
    q: "What does 'conversion-focused' actually mean here?",
    a: "Every screen is designed around one primary action with the friction stripped out: clear value above the fold, trust signals, social proof, and a single, unmissable CTA. We design to a metric, not a mood board.",
  },
  {
    q: "How fast is the first delivery?",
    a: "Your first usable delivery lands within 48 hours of kickoff. From there we iterate in short, visible cycles so you always know what's shipping next.",
  },
  {
    q: "Is there really a guarantee?",
    a: "Yes. On the Growth Partner plan, if a redesigned page doesn't beat your current control in 30 days of testing, the following sprint is on us. We only win when your numbers do.",
  },
  {
    q: "Can I switch plans later?",
    a: "Absolutely. Most clients begin with Product Design for one build, then move to Growth Partner once they want continuous testing and reporting. You can change at any time.",
  },
]
