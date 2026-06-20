export const NAV_LINKS = [
  { label: "Story", href: "#story" },
  { label: "Investing", href: "#investing" },
  { label: "Building", href: "#building" },
  { label: "Advisory", href: "#advisory" },
]

export const PILLARS = [
  {
    id: "investing",
    no: "01",
    tag: "Investing",
    title: "We write the first cheque.",
    body: "Pre-seed to Series A. We back founders before the deck is pretty — when the idea is still scrawled on a napkin and the conviction is louder than the metrics.",
    note: "avg. cheque $250k–$2M",
  },
  {
    id: "building",
    no: "02",
    tag: "Building",
    title: "We build alongside you.",
    body: "Not a portfolio dashboard. An in-house studio of operators, designers and engineers who roll up their sleeves and ship beside the team — code, brand, go-to-market.",
    note: "0 → 1 in weeks, not quarters",
  },
  {
    id: "advisory",
    no: "03",
    tag: "Advisory",
    title: "We stay in the room.",
    body: "Fundraising, hiring the first ten, the hard pivots. We have done it, broken it, and rebuilt it. Honest counsel — no polished platitudes.",
    note: "on-call, founder to founder",
  },
]

export const STATS = [
  { value: "47", label: "ventures backed" },
  { value: "$310M", label: "follow-on raised" },
  { value: "9", label: "exits" },
  { value: "11", label: "operators in-house" },
]

export const PRINCIPLES = [
  "Raw beats polished.",
  "Ship before it's ready.",
  "Conviction over consensus.",
  "Build in the open.",
  "Founders first, always.",
  "Make the unfinished thing.",
]

export const PLANS = [
  {
    name: "Studio Build",
    price: "Equity",
    cadence: "+ co-founder energy",
    blurb: "For 0→1 founders. We build the first version with you.",
    perks: ["Hands-on product squad", "Brand + first funnel", "First cheque included", "Weekly build sessions"],
    accent: "kraft" as const,
    featured: false,
  },
  {
    name: "Lead Round",
    price: "$250k–$2M",
    cadence: "pre-seed / seed",
    blurb: "We lead, set terms fast, and bring the whole studio.",
    perks: ["We lead the round", "Term sheet in 7 days", "Studio access", "Intro to our network", "Board-level support"],
    accent: "marker" as const,
    featured: true,
  },
  {
    name: "Advisory Pod",
    price: "Retainer",
    cadence: "monthly",
    blurb: "Already funded? Plug into the operators on demand.",
    perks: ["On-call operators", "Fundraise prep", "Hiring the first ten", "Pivot war-rooms"],
    accent: "red" as const,
    featured: false,
  },
]

export const FAQS = [
  {
    q: "Do you only invest, or do you actually build?",
    a: "Both — and we much prefer both. Our in-house studio of operators ships product, brand and go-to-market beside the founders. The cheque is the easy part.",
  },
  {
    q: "What stage do you back?",
    a: "Pre-seed through Series A. We love the messy, unfinished, pre-deck moment most. If the idea is scribbled on a napkin and you can't stop talking about it, that's us.",
  },
  {
    q: "How fast can you move?",
    a: "First conversation to term sheet in about a week when the conviction is there. We don't run committees for the sake of theatre.",
  },
  {
    q: "Why does everything here look hand-drawn?",
    a: "Because we are allergic to false polish. We'd rather show the working, the marker scrawls and the torn tape than pretend ventures are clean. They never are.",
  },
]

export const MARQUEE = [
  "BOLD VENTURES STUDIO",
  "INVESTING",
  "BUILDING",
  "ADVISORY",
  "MADE RAW",
  "0 → 1",
  "FOUNDERS FIRST",
]
