export const NAV_LINKS = [
  { label: "Product", href: "#product" },
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
]

export const LOGOS = [
  "NORTHWIND",
  "ACME CO",
  "LUMEN",
  "VERTEX",
  "MONZO",
  "ORBIT",
  "PIXEL",
  "FÆBLE",
]

export const STATS = [
  { value: "150+", label: "Countries paid in" },
  { value: "12k", label: "Teams onboarded" },
  { value: "98%", label: "Renew every year" },
  { value: "4m", label: "Average setup time" },
]

export const FEATURES = [
  {
    no: "01",
    title: "Onboarding",
    serif: "in minutes",
    body: "Send a contract, collect documents, and provision tools — every new hire is productive on day one, anywhere on earth.",
  },
  {
    no: "02",
    title: "Global payroll,",
    serif: "no headaches",
    body: "Run payroll in 150+ countries with local compliance handled for you. One dashboard, every currency, on time.",
  },
  {
    no: "03",
    title: "Time off",
    serif: "made effortless",
    body: "Requests, approvals, and balances in a single tap. Calendars sync automatically so the whole team stays aligned.",
  },
  {
    no: "04",
    title: "People",
    serif: "analytics",
    body: "See headcount, retention, and cost trends in real time. Make the call before the spreadsheet ever loads.",
  },
]

export const SHOWCASE = [
  {
    tag: "REMOTE-FIRST",
    title: "Manage every timezone like it's next door.",
    body: "A single source of truth for your people — contracts, equity, devices, and benefits — wherever they log in from.",
  },
  {
    tag: "COMPLIANCE",
    title: "Local rules, handled automatically.",
    body: "We keep contracts and payroll compliant in every market you hire in, so you never have to learn a new tax code.",
  },
]

export const PRICING = [
  {
    name: "Starter",
    price: "$0",
    cadence: "free forever",
    blurb: "For tiny teams getting organised.",
    features: ["Up to 5 people", "Onboarding flows", "Time-off tracking", "Email support"],
    cta: "Start free",
    featured: false,
  },
  {
    name: "Scale",
    price: "$8",
    cadence: "per person / month",
    blurb: "For growing remote companies.",
    features: [
      "Unlimited people",
      "Global payroll in 150+ countries",
      "Compliance + contracts",
      "People analytics",
      "Priority support",
    ],
    cta: "Create free account",
    featured: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    cadence: "let's talk",
    blurb: "For large, multi-entity orgs.",
    features: ["SSO + SCIM", "Dedicated CSM", "Custom workflows", "SLA & audit logs"],
    cta: "Contact sales",
    featured: false,
  },
]

export const FAQS = [
  {
    q: "How fast can we get set up?",
    a: "Most teams are live in under four minutes. Import your people via CSV or invite them by email — Peoplekit handles the rest.",
  },
  {
    q: "Which countries do you support for payroll?",
    a: "We run compliant payroll in 150+ countries and territories, covering local tax, social contributions, and statutory benefits automatically.",
  },
  {
    q: "Is my data secure?",
    a: "Yes. Peoplekit is SOC 2 Type II certified, encrypts data at rest and in transit, and offers SSO, SCIM, and granular roles on paid plans.",
  },
  {
    q: "Can I switch plans later?",
    a: "Absolutely. Upgrade, downgrade, or cancel any time from billing. Changes are prorated and take effect immediately.",
  },
  {
    q: "Do you offer a free trial?",
    a: "The Starter plan is free forever for up to five people. Scale comes with a 14-day trial — no card required to start.",
  },
]
