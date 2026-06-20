import { Building2, Sprout, Trees, Waves, Wind, Sun } from "lucide-react"

export const PILLARS = [
  {
    icon: Trees,
    title: "Living Façades",
    body: "Vertical canopies that turn dead concrete into breathing, carbon-eating skin for the city.",
  },
  {
    icon: Sprout,
    title: "Biophilic Interiors",
    body: "Rooms designed around daylight, soil and water — spaces that lower cortisol the moment you enter.",
  },
  {
    icon: Waves,
    title: "Water Systems",
    body: "Closed-loop greywater and rain capture feed every wall, leaf and root with zero municipal draw.",
  },
  {
    icon: Wind,
    title: "Passive Climate",
    body: "Plant mass + airflow geometry cool interiors up to 6°C — no compressor, no carbon, no noise.",
  },
  {
    icon: Sun,
    title: "Solar Canopy",
    body: "Translucent PV pergolas harvest light above the green so the jungle and the grid share the sun.",
  },
  {
    icon: Building2,
    title: "Rewilded Blocks",
    body: "We retrofit whole city blocks — parking decks become orchards, alleys become creeks.",
  },
]

export const PROJECTS = [
  {
    tag: "Retrofit",
    name: "Vertical Delta",
    place: "Rotterdam, NL",
    blurb:
      "A 14-storey office tower wrapped in 9,000 m² of living wall — now the densest urban canopy in Europe.",
    stat: "9,000 m² canopy",
    grad: "from-[#0c1f15] to-[#06140e]",
    glow: "#38ff9c",
  },
  {
    tag: "New build",
    name: "The Understory",
    place: "Singapore",
    blurb:
      "Mixed-use towers braided with sky-bridges of rainforest, returning 320% of the site's original biomass.",
    stat: "320% biomass",
    grad: "from-[#0a1e1c] to-[#05110f]",
    glow: "#1fe0c8",
  },
  {
    tag: "Civic",
    name: "Creek & Concrete",
    place: "Los Angeles, US",
    blurb:
      "A daylighted river threads four reclaimed parking lots into a two-kilometre rewilded greenway.",
    stat: "2 km greenway",
    grad: "from-[#141f08] to-[#0a1305]",
    glow: "#b6ff3a",
  },
]

export const VITALS = [
  { value: "−6°C", label: "interior cooling, passive" },
  { value: "41 t", label: "CO₂ captured / yr / block" },
  { value: "94%", label: "rainwater self-supplied" },
  { value: "118", label: "species reintroduced" },
]

export const PLANS = [
  {
    name: "Seed",
    price: "Study",
    cadence: "from €4k",
    blurb: "Feasibility + a living-system concept for a single façade or courtyard.",
    features: ["Site biophilia audit", "Concept render set", "Plant + species palette", "Cost envelope"],
    featured: false,
  },
  {
    name: "Canopy",
    price: "Build",
    cadence: "scoped",
    blurb: "Full design-and-grow delivery for a building or block, end to end.",
    features: [
      "Everything in Seed",
      "Structural + irrigation engineering",
      "Construction supervision",
      "12-month establishment care",
    ],
    featured: true,
  },
  {
    name: "Wildlands",
    price: "Steward",
    cadence: "annual",
    blurb: "Ongoing stewardship to keep the jungle thriving for decades.",
    features: ["Living-system monitoring", "Seasonal replanting", "Biodiversity reporting", "Carbon verification"],
    featured: false,
  },
]

export const FAQS = [
  {
    q: "Will a living building actually survive a real winter?",
    a: "Yes. Every palette is selected for the local hardiness zone and microclimate, and our closed-loop irrigation keeps roots insulated. The Rotterdam canopy has held full coverage through five winters.",
  },
  {
    q: "How much extra structural load does the green add?",
    a: "Modern living-wall systems run 30–60 kg/m² saturated — well within retrofit tolerances for most post-1960 frames. We model loads before a single plant is specified.",
  },
  {
    q: "What does maintenance really look like?",
    a: "Sensor-driven irrigation and our Wildlands stewardship plan handle the day-to-day. Most clients see two on-site visits per quarter plus continuous remote monitoring.",
  },
  {
    q: "Can you work with our existing architects?",
    a: "Always. We slot in as the living-systems lead alongside your team, or take full design responsibility — whichever your project needs.",
  },
]
