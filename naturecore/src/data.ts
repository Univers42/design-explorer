export const partners = [
  "Helios",
  "Voltaic",
  "Greenline",
  "SunCo",
  "Terraform",
  "Aether",
  "Brightside",
  "EcoGrid",
]

export type Step = { n: string; title: string; desc: string }
export const steps: Step[] = [
  {
    n: "01",
    title: "Survey",
    desc: "A 60-second assessment maps your roof, usage and local incentives — no installer visit required.",
  },
  {
    n: "02",
    title: "Design",
    desc: "We model your ideal solar-plus-storage system and show payback, savings and carbon offset up front.",
  },
  {
    n: "03",
    title: "Switch",
    desc: "Vetted local installers handle it end-to-end. You track generation and savings live in the app.",
  },
]

export type Stat = { value: string; label: string }
export const stats: Stat[] = [
  { value: "1.4 GWh", label: "Clean energy generated" },
  { value: "62%", label: "Average bill reduction" },
  { value: "38k", label: "Homes powered" },
  { value: "24k t", label: "CO₂ offset / year" },
]

export type Tier = {
  name: string
  blurb: string
  monthly: number
  yearly: number
  featured?: boolean
  perks: string[]
}
export const tiers: Tier[] = [
  {
    name: "Home",
    blurb: "For a single household going green.",
    monthly: 0,
    yearly: 0,
    perks: [
      "Energy survey & system design",
      "Live generation dashboard",
      "Installer marketplace",
      "Bill & savings tracking",
    ],
  },
  {
    name: "Plus",
    blurb: "For homeowners optimising every watt.",
    monthly: 12,
    yearly: 120,
    featured: true,
    perks: [
      "Everything in Home",
      "Smart battery scheduling",
      "Time-of-use tariff automation",
      "EV charging optimisation",
      "Priority support",
    ],
  },
  {
    name: "Business",
    blurb: "For multi-site portfolios & SMBs.",
    monthly: 49,
    yearly: 490,
    perks: [
      "Everything in Plus",
      "Multi-site management",
      "Carbon reporting & exports",
      "API & accounting integrations",
      "Dedicated success manager",
    ],
  },
]

export type Faq = { q: string; a: string }
export const faqs: Faq[] = [
  {
    q: "Do I need to install anything to start?",
    a: "No. The survey and system design are entirely software-based — we use your address, roof data and usage to model everything. Hardware only comes once you choose to proceed with an installer.",
  },
  {
    q: "How accurate are the savings estimates?",
    a: "Estimates use your real consumption, local irradiance data and current tariffs and incentives. Most customers land within 8% of the projection in year one.",
  },
  {
    q: "Can I keep my current installer?",
    a: "Yes. You can bring your own installer or choose from our vetted marketplace. Naturecore manages the design, monitoring and savings either way.",
  },
  {
    q: "What happens to excess energy?",
    a: "Naturecore automatically routes surplus to your battery, EV or the grid based on live tariffs — maximising your return without any manual tuning.",
  },
  {
    q: "Is my data private?",
    a: "Your energy data is yours. We never sell it, and you can export or delete everything at any time.",
  },
]
