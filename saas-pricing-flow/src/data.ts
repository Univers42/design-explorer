export type Plan = {
  id: string
  name: string
  badge?: string
  priceMonthly: number | "Free" | "Custom"
  priceYearly: number | "Free" | "Custom"
  blurb: string
  cta: string
  featured?: boolean
  features: string[]
}

export const plans: Plan[] = [
  {
    id: "free",
    name: "Starter",
    priceMonthly: "Free",
    priceYearly: "Free",
    blurb: "For creators taking their first steps with Forma AI.",
    cta: "Create free account",
    features: [
      "Up to 3 projects in the cloud",
      "Image export up to 1080p",
      "Core editing & AI assist tools",
      "Free templates and icon library",
      "Community support",
    ],
  },
  {
    id: "pro",
    name: "Professional",
    badge: "Most trusted",
    priceMonthly: 24,
    priceYearly: 19,
    blurb: "For professionals and small teams shipping client work.",
    cta: "Start 14-day trial",
    featured: true,
    features: [
      "Unlimited projects & version history",
      "Image & vector export up to 8K",
      "Full AI suite + brand presets",
      "Real-time collaboration (10 seats)",
      "Priority support, 4-hour response SLA",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    priceMonthly: "Custom",
    priceYearly: "Custom",
    blurb: "For organizations with security and compliance mandates.",
    cta: "Talk to sales",
    features: [
      "SSO / SAML & SCIM provisioning",
      "SOC 2 Type II & GDPR data residency",
      "Dedicated success manager + 99.99% SLA",
      "Audit logs & role-based access control",
      "Custom contracts, DPA & invoicing",
    ],
  },
]

export type Metric = {
  value: string
  label: string
  source: string
}

export const metrics: Metric[] = [
  { value: "12,400+", label: "Teams on Forma AI", source: "Internal billing, Q1 2026" },
  { value: "99.99%", label: "Measured uptime (12 mo)", source: "StatusGator, Apr 2026" },
  { value: "4.9/5", label: "Average customer rating", source: "G2, 1,840 reviews" },
  { value: "38%", label: "Avg. faster delivery", source: "Forrester TEI study, 2025" },
]

export type Cred = {
  title: string
  detail: string
  icon: "shield" | "lock" | "check" | "globe" | "award" | "scale"
}

export const credentials: Cred[] = [
  { title: "SOC 2 Type II", detail: "Independently audited annually", icon: "shield" },
  { title: "GDPR & CCPA", detail: "EU & US data residency", icon: "globe" },
  { title: "ISO 27001", detail: "Information security certified", icon: "award" },
  { title: "AES-256 at rest", detail: "TLS 1.3 in transit", icon: "lock" },
  { title: "HIPAA ready", detail: "BAA available on Enterprise", icon: "scale" },
  { title: "99.99% SLA", detail: "Contractually guaranteed", icon: "check" },
]

export type Quote = {
  quote: string
  name: string
  role: string
  initials: string
}

export const testimonials: Quote[] = [
  {
    quote:
      "We vetted six platforms. Forma AI was the only one that passed our security review on the first pass — SOC 2, SSO and audit logs out of the box.",
    name: "Dana Okafor",
    role: "VP Security, Northwind Financial",
    initials: "DO",
  },
  {
    quote:
      "Predictable pricing and a real SLA mattered more than features. Two years in, uptime has held and our renewal was a formality.",
    name: "Marcus Reyes",
    role: "Director of Design Ops, Meridian Health",
    initials: "MR",
  },
  {
    quote:
      "The 30-day guarantee made the decision risk-free for procurement. We were live and onboarded before the trial even ended.",
    name: "Elina Brandt",
    role: "Head of Brand, Atlas Legal Group",
    initials: "EB",
  },
]

export const faqs: { q: string; a: string }[] = [
  {
    q: "Is my data secure and compliant?",
    a: "Yes. Forma AI is SOC 2 Type II audited and ISO 27001 certified. Data is encrypted with AES-256 at rest and TLS 1.3 in transit. We support GDPR/CCPA data residency, and a signed DPA and BAA are available on Enterprise.",
  },
  {
    q: "What does the 30-day money-back guarantee cover?",
    a: "If Forma AI isn't right for your team, email billing within 30 days of your first paid charge and we'll refund it in full — no forms, no retention call. The guarantee applies to Professional and annual Enterprise plans.",
  },
  {
    q: "Can I switch between monthly and annual billing?",
    a: "Anytime. Switching to annual applies the discounted rate immediately and prorates your current period. Downgrades take effect at the end of the cycle so you never lose paid time.",
  },
  {
    q: "Do you offer SSO and provisioning?",
    a: "SAML-based SSO and SCIM user provisioning are included on Enterprise, with support for Okta, Entra ID, Google Workspace and any SAML 2.0 IdP. Role-based access control and audit logs are included.",
  },
  {
    q: "Is there a discount for nonprofits or education?",
    a: "Yes — verified nonprofits and accredited educational institutions receive 50% off Professional. Contact sales with your documentation and we'll apply it to your account.",
  },
]

export const trustedBy = ["Northwind", "Meridian", "Atlas Legal", "Vanta", "Helix", "Brightline"]
