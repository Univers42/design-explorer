import {
  ShieldCheck,
  TrendingUp,
  Landmark,
  Leaf,
  Scale,
  Globe2,
  type LucideIcon,
} from "lucide-react"

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Approach", href: "#approach" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Insights", href: "#insights" },
  { label: "Contact", href: "#contact" },
]

export const MENU_LINKS = [
  { label: "Home", href: "#top" },
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#approach" },
  { label: "Projects", href: "#portfolio" },
  { label: "Contact", href: "#contact" },
]

export const PARTNERS = [
  "Opensense",
  "DKNY",
  "Under Armour",
  "LIU·JO",
  "ATOM",
  "ECCO",
  "ORUM",
]

export type Pillar = {
  icon: LucideIcon
  title: string
  body: string
}

export const PILLARS: Pillar[] = [
  {
    icon: Scale,
    title: "Disciplined diligence",
    body: "Every commitment passes a 9-stage investment committee, independent audit and on-the-ground verification before a dollar moves.",
  },
  {
    icon: Leaf,
    title: "Regeneration first",
    body: "We back founders restoring natural and industrial systems — measured against science-based targets, not slogans.",
  },
  {
    icon: TrendingUp,
    title: "Returns with proof",
    body: "Quartile-leading performance, reported transparently each quarter with audited NAV and third-party impact attestations.",
  },
  {
    icon: Landmark,
    title: "Institutional rigor",
    body: "Built for pensions, endowments and family offices that demand governance, custody and reporting at the highest standard.",
  },
]

export type Stat = {
  value: string
  label: string
  sub: string
}

export const STATS: Stat[] = [
  { value: "$2.4B", label: "Assets under management", sub: "As of Q1 2026, audited" },
  { value: "47", label: "Portfolio companies", sub: "Across 14 markets" },
  { value: "3.1x", label: "Net realized MOIC", sub: "2014–2024 vintages" },
  { value: "9.2M t", label: "CO₂e avoided", sub: "Verified by SGS" },
]

export type Credential = {
  icon: LucideIcon
  title: string
  detail: string
}

export const CREDENTIALS: Credential[] = [
  { icon: ShieldCheck, title: "SOC 2 Type II", detail: "Independently audited controls" },
  { icon: Landmark, title: "SEC Registered", detail: "RIA · CRD #318204" },
  { icon: Scale, title: "UN PRI Signatory", detail: "A+ responsible-investment rating" },
  { icon: Globe2, title: "B Corp Certified", detail: "Score 112.4 · re-certified 2026" },
]

export type CaseStudy = {
  sector: string
  name: string
  metric: string
  metricLabel: string
  body: string
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    sector: "Grid-scale storage",
    name: "Helion Grid",
    metric: "5.8x",
    metricLabel: "Gross MOIC",
    body: "Seed to Series C lead. Deployed 1.2 GWh of long-duration storage across three continents; exited via strategic acquisition in 2025.",
  },
  {
    sector: "Regenerative agriculture",
    name: "Terrafirma",
    metric: "+340%",
    metricLabel: "ARR growth",
    body: "Soil-carbon measurement platform now verifying 4.1M hectares. Backed at Series A with follow-on across two rounds.",
  },
  {
    sector: "Circular materials",
    name: "Novacycle",
    metric: "92%",
    metricLabel: "Yield recovery",
    body: "Chemical recycling for engineering plastics. Default-alive within 18 months of our lead investment; now cash-flow positive.",
  },
]

export type Testimonial = {
  quote: string
  name: string
  role: string
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "EVR is the rare fund whose impact reporting survives our investment committee unedited. The governance is institutional, the diligence is relentless, and the returns speak for themselves.",
    name: "Margaret Osei",
    role: "CIO, Northbridge Endowment",
  },
  {
    quote:
      "We have allocated to EVR across three vintages. Transparency, audited NAV and a partnership that treats fiduciary duty as sacred — exactly what a pension board needs.",
    name: "David Hartmann",
    role: "Head of Private Markets, Meridian Pension",
  },
]

export type Faq = {
  q: string
  a: string
}

export const FAQS: Faq[] = [
  {
    q: "Who can invest with EVR?",
    a: "EVR funds are open to qualified purchasers and institutional limited partners — pensions, endowments, foundations and single/multi-family offices — subject to accreditation and regulatory eligibility in your jurisdiction.",
  },
  {
    q: "How do you verify impact claims?",
    a: "Every reported metric is attested by an independent third party (SGS, SCS or equivalent) and reconciled to audited financials. We publish methodology, baselines and sources alongside every figure.",
  },
  {
    q: "What is your investment horizon?",
    a: "Our flagship vehicles run on a standard 10+2 year structure with disciplined reserve management. We lead or co-lead, take board seats and support founders from first institutional round through exit.",
  },
  {
    q: "How is my capital safeguarded?",
    a: "Assets are held with a qualified independent custodian, controls are SOC 2 Type II audited annually, and capital calls follow segregated-account procedures reviewed by our administrator and auditor.",
  },
  {
    q: "How quickly will I hear back?",
    a: "Our investor relations team responds to qualified inquiries within one business day. Initial diligence packs, audited statements and our DDQ are available on request after verification.",
  },
]
