import {
  Feather,
  Zap,
  ShieldCheck,
  Wind,
  Footprints,
  Recycle,
} from "lucide-react"

export const NAV_LINKS = [
  { label: "Tech", href: "#tech" },
  { label: "Showcase", href: "#showcase" },
  { label: "Specs", href: "#specs" },
  { label: "Buy", href: "#buy" },
  { label: "FAQ", href: "#faq" },
]

export const STATS = [
  { value: "−38%", label: "Energy loss per stride" },
  { value: "184g", label: "Per shoe, size US 9" },
  { value: "4.2mm", label: "Carbon propulsion plate" },
  { value: "60+", label: "Pro athletes racing in VOLT" },
]

export const FEATURES = [
  {
    icon: Zap,
    title: "Carbon Propulsion Plate",
    body: "A full-length 4.2mm carbon fiber plate stores and returns energy on every push-off, turning effort into forward drive.",
  },
  {
    icon: Feather,
    title: "ZeroGravity Foam",
    body: "A supercritical nitrogen-infused midsole that's 23% lighter than standard foam, yet returns more energy stride after stride.",
  },
  {
    icon: Wind,
    title: "AeroKnit Upper",
    body: "An engineered one-piece knit that breathes where you need it and locks down where you don't. No seams, no hot spots.",
  },
  {
    icon: Footprints,
    title: "GripLock Outsole",
    body: "Multi-directional rubber lugs bite into the road and the track, holding the line through every corner and sprint.",
  },
  {
    icon: ShieldCheck,
    title: "Race-Tested Durability",
    body: "Engineered for 500+ kilometers. The same compound our marathon athletes trust from training block to start line.",
  },
  {
    icon: Recycle,
    title: "30% Reclaimed Build",
    body: "Built with a third reclaimed materials by weight — performance that doesn't cost the planet a single second.",
  },
]

export const COLORWAYS = [
  {
    name: "Volt Strike",
    tag: "Signature",
    grad: "linear-gradient(135deg, #1a1a1f 0%, #2a2e0f 55%, #d7ff2e 130%)",
    accent: "#d7ff2e",
  },
  {
    name: "Ember Run",
    tag: "Limited",
    grad: "linear-gradient(135deg, #1a1416 0%, #321410 55%, #ff5722 130%)",
    accent: "#ff5722",
  },
  {
    name: "Phantom Black",
    tag: "Core",
    grad: "linear-gradient(135deg, #0c0c0e 0%, #1c1c22 60%, #3a3a44 130%)",
    accent: "#9ca3af",
  },
  {
    name: "Arctic Pulse",
    tag: "New",
    grad: "linear-gradient(135deg, #0d1418 0%, #102633 55%, #38bdf8 130%)",
    accent: "#38bdf8",
  },
]

export const TIERS = [
  {
    name: "VOLT Core",
    price: 180,
    tagline: "Daily trainer, everyday speed.",
    features: [
      "ZeroGravity foam midsole",
      "AeroKnit breathable upper",
      "GripLock road outsole",
      "Standard colorways",
      "30-day comfort guarantee",
    ],
    cta: "Add to bag",
    featured: false,
  },
  {
    name: "VOLT Race",
    price: 250,
    tagline: "The carbon-plated race-day weapon.",
    features: [
      "Everything in Core",
      "4.2mm carbon propulsion plate",
      "Tuned race-day geometry",
      "Limited Volt Strike colorway",
      "Priority restock access",
      "Free express shipping",
    ],
    cta: "Add to bag",
    featured: true,
  },
  {
    name: "VOLT Elite",
    price: 320,
    tagline: "Bespoke fit, pro-level service.",
    features: [
      "Everything in Race",
      "3D gait-scan custom fit",
      "Hand-finished build",
      "Two colorways included",
      "Lifetime resole program",
      "Personal fit concierge",
    ],
    cta: "Book a fitting",
    featured: false,
  },
]

export const FAQS = [
  {
    q: "How should the VOLT Race fit?",
    a: "Race-day shoes run snug for a locked-in feel. We recommend your true running size — most athletes find their everyday size ideal. Half-size exchanges are free within 30 days.",
  },
  {
    q: "How many kilometers will the carbon plate last?",
    a: "The propulsion plate and midsole are engineered for 500+ kilometers of energy return. After that, the VOLT Elite lifetime resole program keeps your pair racing for years.",
  },
  {
    q: "Can I use VOLT for daily training and racing?",
    a: "VOLT Core is built as a versatile daily trainer. VOLT Race is tuned for tempo runs and race day — many athletes rotate both for the best of speed and longevity.",
  },
  {
    q: "What's the return and exchange policy?",
    a: "Run in them. If they're not right within 30 days, return or exchange them — even outdoors, even used. We cover return shipping in full.",
  },
  {
    q: "Are VOLT shoes sustainably made?",
    a: "Every pair is built with at least 30% reclaimed materials by weight, assembled in a facility powered by renewable energy, and shipped in recycled packaging.",
  },
]
