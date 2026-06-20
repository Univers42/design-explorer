import {
  Truck,
  Radar,
  PackageCheck,
  Banknote,
  Boxes,
  Route,
} from "lucide-react"

export const NAV_LINKS = [
  { label: "Network", href: "#network" },
  { label: "Tracking", href: "#tracking" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
]

export const STATS = [
  { value: "2.4M", label: "Loads moved" },
  { value: "187", label: "Cities live" },
  { value: "31min", label: "Avg first mile" },
  { value: "0", label: "Hidden fees" },
]

export const MARQUEE = [
  "SAME-DAY FREIGHT",
  "LIVE GPS",
  "NO HIDDEN FEES",
  "187 CITIES",
  "BONDED CARRIERS",
  "FLAT-RATE HAULS",
  "24/7 DISPATCH",
]

export const FEATURES = [
  {
    icon: Radar,
    title: "Live Radar",
    body: "Watch every crate move on a real map. Pings every 4 seconds. No guessing, no 'out for delivery' lies.",
    color: "acid",
  },
  {
    icon: Banknote,
    title: "Flat Rate",
    body: "One price, locked at checkout. No fuel surcharge ambush, no peak-season tax, no asterisk.",
    color: "red",
  },
  {
    icon: PackageCheck,
    title: "Proof Or Refund",
    body: "Time-stamped photo + signature on every drop. Missing? You get your money back in 48 hours. Period.",
    color: "blue",
  },
  {
    icon: Route,
    title: "Smart Routes",
    body: "Our dispatch engine re-plots around traffic, weather and weight in real time. Fewer miles, faster hauls.",
    color: "pink",
  },
  {
    icon: Boxes,
    title: "Any Load",
    body: "Envelopes to 18-wheelers. Pallets, cold chain, oversized. If it fits a truck, HAUL! takes it.",
    color: "acid",
  },
  {
    icon: Truck,
    title: "Bonded Fleet",
    body: "Every carrier is vetted, insured and bonded. Your cargo is covered door to door, no fine print.",
    color: "red",
  },
]

export const STEPS = [
  {
    no: "01",
    title: "Drop a pin",
    body: "Tell us pickup, drop-off and what you're moving. Get a flat quote in under 10 seconds.",
  },
  {
    no: "02",
    title: "We dispatch",
    body: "Nearest bonded carrier is assigned instantly. You get a name, a face and a live ETA.",
  },
  {
    no: "03",
    title: "Watch it move",
    body: "Track the haul in real time. Notifications at pickup, in transit and the second it lands.",
  },
  {
    no: "04",
    title: "Signed & done",
    body: "Photo proof + signature. Auto-receipt. If anything's off, the refund is automatic.",
  },
]

export const PRICING = [
  {
    name: "RUNNER",
    price: "$9",
    unit: "/ haul",
    blurb: "Single drops across town.",
    accent: "white",
    features: [
      "Up to 20kg",
      "Same-city delivery",
      "Live GPS tracking",
      "Photo proof of drop",
    ],
    cta: "Start a haul",
    featured: false,
  },
  {
    name: "FLEET",
    price: "$149",
    unit: "/ mo",
    blurb: "For shops moving daily.",
    accent: "acid",
    features: [
      "Unlimited dispatch",
      "Flat-rate zones",
      "Priority carriers",
      "Team dashboard",
      "Proof-or-refund SLA",
    ],
    cta: "Go Fleet",
    featured: true,
  },
  {
    name: "FREIGHT",
    price: "Custom",
    unit: "",
    blurb: "Pallets, cold chain, bulk.",
    accent: "white",
    features: [
      "LTL & FTL freight",
      "Dedicated dispatcher",
      "API + webhooks",
      "Bonded cold chain",
    ],
    cta: "Talk to dispatch",
    featured: false,
  },
]

export const FAQS = [
  {
    q: "How fast is same-day, really?",
    a: "Median first-mile pickup is 31 minutes from booking. In our 187 live cities, intra-city drops average under 3 hours door to door.",
  },
  {
    q: "What does 'no hidden fees' actually mean?",
    a: "The number you see at checkout is the number you pay. No fuel surcharge, no peak tax, no residential fee, no waiting-time gotcha. One flat rate, locked.",
  },
  {
    q: "What if my package goes missing?",
    a: "Every haul ends with time-stamped photo proof and a signature. If a drop can't be proven, the refund is automatic and lands within 48 hours.",
  },
  {
    q: "Can you move freight, not just parcels?",
    a: "Yes. From envelopes to full 18-wheel loads, including pallets, oversized cargo and bonded cold chain. Pick FREIGHT and a dispatcher builds the plan.",
  },
  {
    q: "Are your carriers insured?",
    a: "All carriers are vetted, insured and bonded before they ever touch your cargo. Coverage runs door to door with zero fine print.",
  },
]

export const FOOTER_COLS = [
  {
    head: "Company",
    links: ["Founding", "Platform", "Testify", "Careers"],
  },
  {
    head: "Mobile",
    links: ["Get Apple App", "Get Google App", "Driver App"],
  },
  {
    head: "Contracts",
    links: ["Private Data", "User Consent", "Carrier Terms"],
  },
]
