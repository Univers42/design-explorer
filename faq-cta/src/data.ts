import {
  Globe2,
  ShieldCheck,
  Zap,
  LineChart,
  Banknote,
  Smartphone,
} from "lucide-react"

export const stats = [
  { value: "150+", label: "Countries" },
  { value: "$48B", label: "Sent securely" },
  { value: "0.4%", label: "Median fee" },
  { value: "4.9", label: "App rating" },
] as const

export const features = [
  {
    icon: Globe2,
    title: "Send to 150+ countries",
    body: "Reach family, friends and suppliers in over 150 countries with local-rail payouts that land in minutes, not days.",
  },
  {
    icon: LineChart,
    title: "Real mid-market rates",
    body: "We pass on the live mid-market exchange rate with a single, transparent fee shown before you ever confirm.",
  },
  {
    icon: Zap,
    title: "Instant settlement",
    body: "Most transfers clear in under 30 seconds on supported corridors, with live tracking from send to receipt.",
  },
  {
    icon: ShieldCheck,
    title: "Bank-grade security",
    body: "Funds are safeguarded with regulated partners, 256-bit encryption and biometric sign-in on every device.",
  },
  {
    icon: Banknote,
    title: "No hidden margins",
    body: "What you see is what you pay. No markup baked into the rate, no surprise charges on arrival.",
  },
  {
    icon: Smartphone,
    title: "Built for mobile",
    body: "Send, schedule and track from a single screen. Recurring transfers and rate alerts keep you ahead.",
  },
] as const

export const steps = [
  {
    n: "01",
    title: "Pick your route",
    body: "Choose where the money goes and the amount. We lock the live rate the moment you confirm.",
  },
  {
    n: "02",
    title: "Pay your way",
    body: "Fund from your bank, card or balance. We verify instantly and start the payout immediately.",
  },
  {
    n: "03",
    title: "They get paid",
    body: "Your recipient is notified in real time and the funds land in their account, often within seconds.",
  },
] as const

export type Plan = {
  name: string
  fee: string
  blurb: string
  features: string[]
  cta: string
  featured?: boolean
}

export const plans: Plan[] = [
  {
    name: "Personal",
    fee: "0.5%",
    blurb: "For everyday transfers to family and friends abroad.",
    features: [
      "Send to 150+ countries",
      "Live mid-market rates",
      "Up to $10k / month",
      "Standard email support",
    ],
    cta: "Start sending",
  },
  {
    name: "Plus",
    fee: "0.3%",
    blurb: "Lower fees and higher limits for frequent senders.",
    features: [
      "Everything in Personal",
      "Up to $100k / month",
      "Recurring transfers & rate alerts",
      "Priority chat support",
    ],
    cta: "Go Plus",
    featured: true,
  },
  {
    name: "Business",
    fee: "Custom",
    blurb: "Multi-currency payouts and API access for teams.",
    features: [
      "Everything in Plus",
      "Unlimited monthly volume",
      "Batch payouts & API",
      "Dedicated account manager",
    ],
    cta: "Contact sales",
  },
]

export const faqs = [
  {
    q: "How long does a transfer take?",
    a: "Most transfers on supported corridors settle in under 30 seconds. Some destinations clear within a few hours depending on the receiving bank and local cut-off times. You will always see an estimated arrival before you confirm.",
  },
  {
    q: "What exchange rate do I get?",
    a: "You always get the live mid-market rate — the same rate you would find on a reputable financial data source — with a single transparent fee shown up front. We never bake a hidden margin into the rate.",
  },
  {
    q: "How much does it cost to send money?",
    a: "Fees start at 0.3% of the transfer amount on the Plus plan and 0.5% on Personal. The exact fee is calculated and displayed before you confirm, so there are never surprises on either side.",
  },
  {
    q: "Is my money safe with Wirefare?",
    a: "Yes. Funds are held with regulated banking partners and safeguarded separately from company accounts. Every session is protected with 256-bit encryption and biometric sign-in, and we are monitored by financial regulators in each market we serve.",
  },
  {
    q: "Which countries can I send to?",
    a: "You can send to over 150 countries across the Americas, Europe, Africa, Asia and Oceania. Payouts arrive via local rails, bank deposit, mobile wallet or cash pickup depending on the destination.",
  },
  {
    q: "Can I set up recurring transfers?",
    a: "Absolutely. On Plus and Business you can schedule recurring transfers, set rate alerts to send automatically when a target rate is hit, and manage everything from a single dashboard.",
  },
]

export const footerLinks = {
  Product: ["Send money", "Track a transfer", "Exchange rates", "Mobile app"],
  Company: ["About", "Careers", "Press", "Blog"],
  Support: ["Help center", "Contact us", "System status", "Security"],
  Legal: ["Privacy", "Terms", "Licenses", "Cookies"],
} as const
