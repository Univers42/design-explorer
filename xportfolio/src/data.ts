// Brandly — content model for the Swiss Modernism 2.0 brand studio.

export const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "Studio", href: "#studio" },
  { label: "Services", href: "#services" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
] as const

export const HERO_STATS = [
  { value: "50+", label: "Brands launched" },
  { value: "5+", label: "Years in the field" },
  { value: "12", label: "Industry awards" },
] as const

export const MARQUEE_WORDS = [
  "Identity",
  "Strategy",
  "Typography",
  "Motion",
  "Packaging",
  "Art Direction",
  "Naming",
  "Systems",
] as const

export const SERVICES = [
  {
    no: "01",
    title: "Brand Strategy",
    body: "Positioning, naming and verbal identity built on research — a foundation the visual system can stand on.",
    tags: ["Positioning", "Naming", "Voice"],
  },
  {
    no: "02",
    title: "Visual Identity",
    body: "Logotype, type scale, colour and a modular grid documented as a working design system, not a static logo.",
    tags: ["Logotype", "Grid", "Palette"],
  },
  {
    no: "03",
    title: "Motion & Web",
    body: "Identity in motion: kinetic typography, interface kits and production-ready front-end built on the same grid.",
    tags: ["Kinetic", "UI Kit", "Front-end"],
  },
  {
    no: "04",
    title: "Art Direction",
    body: "Photography direction, packaging and campaign systems that keep every touchpoint speaking one language.",
    tags: ["Photo", "Packaging", "Campaign"],
  },
] as const

export const WORK = [
  {
    no: "01",
    client: "Frame Blox",
    sector: "Architecture",
    year: "2026",
    title: "A rigid grid for a fluid practice",
    swatch: "#e8442a",
  },
  {
    no: "02",
    client: "Supa Blox",
    sector: "Fintech",
    year: "2025",
    title: "Numerals as the whole identity",
    swatch: "#0a0a0a",
  },
  {
    no: "03",
    client: "Hype Blox",
    sector: "Media",
    year: "2025",
    title: "A wordmark that never sits still",
    swatch: "#1f5fff",
  },
  {
    no: "04",
    client: "Ultra Blox",
    sector: "Hardware",
    year: "2024",
    title: "Engineering drawn as a system",
    swatch: "#127a3e",
  },
] as const

export const PROCESS = [
  { no: "01", title: "Discover", body: "Audit, interviews and a competitive map. We define the problem before drawing a line." },
  { no: "02", title: "Define", body: "Strategy, positioning and naming locked into a single written brief everyone signs." },
  { no: "03", title: "Design", body: "The visual system built live on the grid — type, colour, motion, components." },
  { no: "04", title: "Deliver", body: "Guidelines, asset libraries and a launch kit your team can run without us." },
] as const

export const PRICING = [
  {
    name: "Identity",
    price: "12K",
    cadence: "fixed scope",
    blurb: "A focused identity for founders and product launches.",
    features: [
      "Strategy workshop",
      "Logotype + 1 lockup",
      "Type & colour system",
      "Mini brand guide",
      "4-week timeline",
    ],
    featured: false,
  },
  {
    name: "System",
    price: "34K",
    cadence: "most chosen",
    blurb: "A complete brand system for scaling companies.",
    features: [
      "Everything in Identity",
      "Full visual language",
      "Motion principles",
      "Web design system",
      "Guidelines + asset library",
      "8-week timeline",
    ],
    featured: true,
  },
  {
    name: "Studio",
    price: "Retainer",
    cadence: "monthly",
    blurb: "An embedded design partner for ongoing brand work.",
    features: [
      "Dedicated design lead",
      "Rolling backlog",
      "Campaigns & packaging",
      "Quarterly brand reviews",
      "Priority turnaround",
    ],
    featured: false,
  },
] as const

export const FAQS = [
  {
    q: "How long does a brand project take?",
    a: "A focused identity runs about four weeks; a full system runs eight to ten. We share a dated plan at kickoff and hold to it — the Swiss grid keeps scope honest.",
  },
  {
    q: "Do you work with early-stage founders?",
    a: "Often. The Identity package is built exactly for pre-seed and product launches — tight scope, fixed price, no surprises.",
  },
  {
    q: "What do we actually receive at the end?",
    a: "Source files, an asset library, written brand guidelines, and a launch kit. For System and Studio engagements you also get a working web design system.",
  },
  {
    q: "Can you build the website too?",
    a: "Yes. Motion & Web is a core service — we hand over production-ready front-end built on the same grid as the identity, not a redrawn approximation.",
  },
  {
    q: "How do payments work?",
    a: "Fixed-scope projects bill 50% to start and 50% on delivery. Retainers bill monthly. Everything is agreed in writing before a single pixel moves.",
  },
] as const

export const FOOTER_LINKS = [
  {
    title: "Studio",
    links: ["About", "Process", "Careers", "Press"],
  },
  {
    title: "Services",
    links: ["Strategy", "Identity", "Motion & Web", "Art Direction"],
  },
  {
    title: "Connect",
    links: ["Instagram", "LinkedIn", "Behance", "Dribbble"],
  },
] as const
