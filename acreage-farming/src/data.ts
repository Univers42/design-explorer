import {
  Sprout,
  Droplets,
  SunMedium,
  Satellite,
  Leaf,
  Wind,
  Bug,
  Tractor,
} from "lucide-react"

export const navLinks = [
  { label: "Platform", href: "#platform" },
  { label: "How it works", href: "#how" },
  { label: "Field proof", href: "#proof" },
  { label: "Plans", href: "#plans" },
  { label: "Questions", href: "#faq" },
]

export const stats = [
  { value: "31%", label: "Average yield lift across enrolled acreage" },
  { value: "42%", label: "Less irrigation water drawn per season" },
  { value: "2.4M", label: "Acres reading live soil + canopy data" },
  { value: "9 yrs", label: "Soil-carbon gain in independent trials" },
]

export const features = [
  {
    icon: Droplets,
    title: "Living soil intelligence",
    body: "Buried probes read moisture, nitrogen and microbial heat every fifteen minutes, so you water and feed the soil — not the calendar.",
    tone: "moss",
  },
  {
    icon: Satellite,
    title: "Canopy from above",
    body: "Daily multispectral passes map stress, vigour and bloom acre by acre, turning a whole farm into one breathing organism on your screen.",
    tone: "sky",
  },
  {
    icon: Bug,
    title: "Beneficial-first pest reads",
    body: "Edge sensors count pollinators and predators alongside pests, recommending the lightest touch that keeps the field's web intact.",
    tone: "earth",
  },
  {
    icon: Wind,
    title: "Microclimate forecasting",
    body: "Hyper-local wind, frost and humidity models give you a four-day window for every block, down to the hedgerow.",
    tone: "sky",
  },
  {
    icon: Leaf,
    title: "Regenerative scoring",
    body: "Track cover-crop roots, carbon and biodiversity as one living score that grows season over season — proof you can sell.",
    tone: "moss",
  },
  {
    icon: Tractor,
    title: "Quiet automation",
    body: "Drip lines, gates and rovers act on the soil's own signals. You stay in the loop; the land does the talking.",
    tone: "earth",
  },
]

export const steps = [
  {
    icon: Sprout,
    title: "Root the network",
    body: "We plant solar probes and a gateway across your acreage in a single morning. No trenching, no wiring — they sip sunlight and start listening.",
  },
  {
    icon: SunMedium,
    title: "Let it learn the land",
    body: "Across two weeks Acreage maps your soil's rhythm, your water table and your canopy, building a living baseline unique to your ground.",
  },
  {
    icon: Leaf,
    title: "Grow with the signals",
    body: "Open the app to a calm, plain-language plan each dawn. Approve it, automate it, or just watch — every acre tended in tune with the season.",
  },
]

export const logos = [
  "Hollow Oak Farms",
  "Riverbend Co-op",
  "Meadowlark Orchards",
  "Stonefield Estate",
  "Greenfurrow",
  "Cedar Ridge Dairy",
  "Wildroot Collective",
]

export const plans = [
  {
    name: "Smallholding",
    price: "$0",
    cadence: "/ first 25 acres",
    blurb: "For market gardens and family plots finding their rhythm.",
    features: [
      "Up to 6 living soil probes",
      "Weekly canopy snapshots",
      "Dawn plan in plain language",
      "Community knowledge garden",
    ],
    cta: "Start free",
    featured: false,
  },
  {
    name: "Working Farm",
    price: "$3",
    cadence: "/ acre · month",
    blurb: "The full breathing platform for farms that live by the land.",
    features: [
      "Unlimited probes + daily canopy",
      "Microclimate 4-day forecasting",
      "Quiet automation for drip & gates",
      "Regenerative score & carbon proof",
      "Priority agronomist on call",
    ],
    cta: "Grow with Acreage",
    featured: true,
  },
  {
    name: "Estate & Co-op",
    price: "Let's talk",
    cadence: "",
    blurb: "Many farms, one canopy. Shared insight across the whole valley.",
    features: [
      "Multi-farm living dashboard",
      "API into your existing kit",
      "Custom regenerative reporting",
      "On-site soil scientist days",
    ],
    cta: "Book a field walk",
    featured: false,
  },
]

export const faqs = [
  {
    q: "Do the sensors need power or wiring across my fields?",
    a: "No trenching, no mains. Each probe runs on a small solar cell and talks to a single low-power gateway over kilometres of open ground. You plant them like seedlings and walk away.",
  },
  {
    q: "Is this only for big industrial farms?",
    a: "Quite the opposite. Acreage was built for working farms and market gardens first. The free Smallholding tier covers your first 25 acres so you can feel the difference before you ever pay.",
  },
  {
    q: "What does 'regenerative scoring' actually measure?",
    a: "We track soil-carbon trend, root depth from your cover crops, water retention and on-field biodiversity, then roll them into one living score. It is audit-ready proof for buyers, schemes and lenders.",
  },
  {
    q: "Will it tell me to spray less?",
    a: "Usually, yes. Because we count beneficial insects alongside pests, Acreage recommends the lightest intervention that protects both your crop and the field's natural web — and often that means doing nothing at all.",
  },
  {
    q: "Can I keep my existing irrigation and machinery?",
    a: "Yes. Acreage reads the land and hands you a plan; the Working Farm tier can also nudge compatible drip lines, gates and rovers. Everything stays under your hand — you approve before anything moves.",
  },
]
