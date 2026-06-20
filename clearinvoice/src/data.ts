import {
  FileText,
  Zap,
  ShieldCheck,
  RefreshCcw,
  Globe2,
  BarChart3,
} from "lucide-react"

export const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
]

export const FEATURES = [
  {
    icon: FileText,
    no: "01",
    title: "Invoices in seconds",
    body: "Generate clean, branded invoices the moment a sale closes. No templates to fight, no formatting to fix.",
  },
  {
    icon: Zap,
    no: "02",
    title: "Get paid faster",
    body: "Smart reminders and one-tap pay links cut your average collection time from 34 days to 9.",
  },
  {
    icon: RefreshCcw,
    no: "03",
    title: "Recurring on autopilot",
    body: "Subscriptions, retainers and usage billing run themselves — dunning, retries and receipts included.",
  },
  {
    icon: Globe2,
    no: "04",
    title: "135 currencies",
    body: "Bill anyone, anywhere. Tax, VAT and exchange rates handled the instant the invoice is sent.",
  },
  {
    icon: BarChart3,
    no: "05",
    title: "Revenue, in focus",
    body: "MRR, churn and cashflow in one quiet dashboard. The number that matters, never buried.",
  },
  {
    icon: ShieldCheck,
    no: "06",
    title: "Built like a vault",
    body: "SOC 2 Type II, bank-grade encryption and audit logs on every line item. Boring, on purpose.",
  },
]

export const STATS = [
  { value: "210K+", label: "Stores worldwide" },
  { value: "3x", label: "Lower operating cost" },
  { value: "9 days", label: "Avg. time to pay" },
  { value: "135", label: "Currencies supported" },
]

export const PRICING = [
  {
    name: "Solo",
    price: "$0",
    cadence: "/forever",
    tagline: "For freelancers finding their footing.",
    features: [
      "Up to 5 invoices / month",
      "1 currency",
      "Pay links",
      "Email support",
    ],
    cta: "Start free",
    featured: false,
  },
  {
    name: "Studio",
    price: "$19",
    cadence: "/month",
    tagline: "For growing stores that hate chasing money.",
    features: [
      "Unlimited invoices",
      "135 currencies + tax",
      "Recurring & subscriptions",
      "Smart reminders & dunning",
      "Revenue dashboard",
    ],
    cta: "Start 14-day trial",
    featured: true,
  },
  {
    name: "Scale",
    price: "$59",
    cadence: "/month",
    tagline: "For teams running real volume.",
    features: [
      "Everything in Studio",
      "Roles & approvals",
      "API + webhooks",
      "SOC 2 reports",
      "Priority support",
    ],
    cta: "Talk to sales",
    featured: false,
  },
]

export const REVIEWS = [
  {
    quote:
      "We replaced three tools with ClearInvoice and shaved our finance ops to a single afternoon a week.",
    name: "Mara Velez",
    role: "Founder, Northbound Goods",
  },
  {
    quote:
      "Cashflow stopped being a guessing game. Reminders do the awkward chasing so I never have to.",
    name: "Devon Okafor",
    role: "Owner, Okafor Studio",
  },
  {
    quote:
      "It looks like nothing and does everything. The restraint is the feature.",
    name: "Lina Strand",
    role: "CFO, Halt & Co.",
  },
]

export const FAQS = [
  {
    q: "Do I need a card to start?",
    a: "No. The Solo plan is free forever and the Studio trial runs 14 days with no card up front. Add billing only when you decide to keep it.",
  },
  {
    q: "Can I import my existing invoices?",
    a: "Yes. Drop in a CSV or connect Stripe, QuickBooks or Xero and ClearInvoice maps your customers, items and history automatically.",
  },
  {
    q: "How do recurring invoices work?",
    a: "Set a cadence once. We generate, send, remind, retry failed cards and file receipts — you only hear from us when something needs a human.",
  },
  {
    q: "Is my data secure?",
    a: "We're SOC 2 Type II certified with bank-grade encryption at rest and in transit, plus immutable audit logs on every change.",
  },
  {
    q: "Can I cancel anytime?",
    a: "Anytime, in two clicks. You keep read access to your full invoice history even on the free plan.",
  },
]
