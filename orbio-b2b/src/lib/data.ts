import {
  Users,
  TrendingUp,
  FileText,
  Calculator,
  Boxes,
  UserCog,
  KanbanSquare,
  ShoppingCart,
  Factory,
  Megaphone,
  LifeBuoy,
  CreditCard,
  type LucideIcon,
} from "lucide-react"

export type AppModule = {
  name: string
  icon: LucideIcon
  blurb: string
}

export const modules: AppModule[] = [
  { name: "CRM", icon: Users, blurb: "Track leads, score pipelines and close more deals with a 360° customer view." },
  { name: "Sales", icon: TrendingUp, blurb: "Quotes to orders in minutes. Configurable products and e-signatures built in." },
  { name: "Invoicing", icon: FileText, blurb: "Send branded invoices, automate reminders and get paid 2× faster." },
  { name: "Accounting", icon: Calculator, blurb: "Real-time ledgers, bank sync and one-click reconciliation and reports." },
  { name: "Inventory", icon: Boxes, blurb: "Multi-warehouse stock, barcode scanning and smart reordering rules." },
  { name: "HR", icon: UserCog, blurb: "Onboarding, time-off, payroll and an org chart your whole team loves." },
  { name: "Projects", icon: KanbanSquare, blurb: "Plan with kanban or Gantt, log time and bill clients automatically." },
  { name: "eCommerce", icon: ShoppingCart, blurb: "Launch a storefront that syncs stock, pricing and orders in real time." },
  { name: "Manufacturing", icon: Factory, blurb: "Bills of materials, work orders and shop-floor scheduling made simple." },
  { name: "Marketing", icon: Megaphone, blurb: "Email journeys, landing pages and attribution wired to your CRM." },
  { name: "Helpdesk", icon: LifeBuoy, blurb: "Omnichannel tickets, SLAs and a self-serve knowledge base." },
  { name: "POS", icon: CreditCard, blurb: "Sell in-store or on the go — offline-ready and synced to inventory." },
]

export const integrations = [
  "Stripe", "Shopify", "Slack", "QuickBooks", "HubSpot", "Zapier",
  "Mailchimp", "DocuSign", "Xero", "Salesforce", "Google Workspace", "Notion",
]

export type Plan = {
  name: string
  tagline: string
  monthly: number
  annual: number
  popular?: boolean
  cta: string
  features: string[]
}

export const plans: Plan[] = [
  {
    name: "Starter",
    tagline: "For small teams getting organized.",
    monthly: 0,
    annual: 0,
    cta: "Start free",
    features: [
      "Up to 5 users",
      "3 apps included",
      "CRM, Invoicing & Projects",
      "Community support",
      "1 GB document storage",
    ],
  },
  {
    name: "Business",
    tagline: "For growing companies that need it all.",
    monthly: 32,
    annual: 26,
    popular: true,
    cta: "Start 15-day trial",
    features: [
      "Unlimited users",
      "All 12 apps unlocked",
      "Automations & workflows",
      "Priority email & chat support",
      "100 GB storage",
      "Advanced reporting",
    ],
  },
  {
    name: "Enterprise",
    tagline: "For organizations at scale.",
    monthly: 58,
    annual: 47,
    cta: "Book a demo",
    features: [
      "Everything in Business",
      "SSO / SAML & SCIM",
      "Dedicated success manager",
      "Custom SLAs & 99.99% uptime",
      "Unlimited storage",
      "On-premise option",
    ],
  },
]

export type Testimonial = {
  quote: string
  name: string
  role: string
  company: string
  initials: string
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "We replaced six separate tools with Orbio. Onboarding a new hire used to take a week of logins — now it's one.",
    name: "Maya Fischer",
    role: "COO",
    company: "Northwind Logistics",
    initials: "MF",
  },
  {
    quote:
      "Quote-to-cash dropped from 11 days to 3. The CRM and Invoicing apps talking to each other is the whole game.",
    name: "Daniel Okoro",
    role: "VP Sales",
    company: "Helio Manufacturing",
    initials: "DO",
  },
  {
    quote:
      "Our accountant actually thanked us. Real-time books, automatic reconciliation, and audits that take an afternoon.",
    name: "Priya Nair",
    role: "Finance Director",
    company: "Atlas Retail Group",
    initials: "PN",
  },
  {
    quote:
      "One platform, one bill, one vendor. Orbio cut our software spend by 40% while doing more than the stack it replaced.",
    name: "Lukas Berg",
    role: "CEO",
    company: "Vantage Studios",
    initials: "LB",
  },
]

export type Faq = { q: string; a: string }

export const faqs: Faq[] = [
  {
    q: "Can I start with just one app and add more later?",
    a: "Absolutely. Most customers begin with CRM or Invoicing and switch on new apps as they grow. Everything shares the same data, so adding an app takes minutes — no migrations or re-integrations.",
  },
  {
    q: "How does pricing work as my team grows?",
    a: "The Starter plan is free for up to 5 users. Business and Enterprise are billed per active user, per month, with a discount when you pay annually. You only pay for seats you actually use.",
  },
  {
    q: "Do you offer data migration and onboarding help?",
    a: "Yes. Business plans include guided onboarding, and Enterprise customers get a dedicated success manager plus white-glove migration from spreadsheets or legacy systems.",
  },
  {
    q: "Is my data secure and compliant?",
    a: "Orbio is SOC 2 Type II certified and GDPR compliant, with encryption at rest and in transit, role-based access, audit logs, and SSO/SAML on Enterprise.",
  },
  {
    q: "What integrations are available?",
    a: "Native connectors for Stripe, Shopify, Slack, QuickBooks, HubSpot and dozens more, plus a full REST API and webhooks. Zapier covers thousands of additional apps.",
  },
  {
    q: "Can I cancel anytime?",
    a: "Yes. Plans are month-to-month or annual, and you can downgrade, upgrade or cancel from your billing settings at any time — no lock-in contracts.",
  },
]

export const navLinks = [
  { label: "Apps", href: "#apps" },
  { label: "Solutions", href: "#modules" },
  { label: "Pricing", href: "#pricing" },
  { label: "Resources", href: "#faq" },
]
