export const NAV_LINKS = [
  { label: "Studio", href: "#studio" },
  { label: "Approach", href: "#approach" },
  { label: "Projects", href: "#projects" },
  { label: "Engagements", href: "#engagements" },
  { label: "Journal", href: "#faq" },
] as const

export const STATS = [
  { value: "2009", label: "Founded in Lisbon" },
  { value: "48", label: "Completed works" },
  { value: "11", label: "International awards" },
  { value: "9", label: "Countries built in" },
] as const

export const PRINCIPLES = [
  {
    no: "01",
    title: "Light as Material",
    body: "Every plan begins with the sun. We model a year of shadow and glare before a single wall is drawn, so daylight becomes structure rather than afterthought.",
  },
  {
    no: "02",
    title: "Layered Depth",
    body: "Space is read in planes — foreground, threshold, distance. We compose mass and void so a room reveals itself slowly, holding the eye instead of releasing it.",
  },
  {
    no: "03",
    title: "Honest Mass",
    body: "Concrete, stone, oxidised steel. Materials are left to age and speak. We detail joints to be seen, not concealed, so a building tells the truth about how it stands.",
  },
  {
    no: "04",
    title: "Quiet Technology",
    body: "Climate, acoustics and energy are engineered to disappear. The most advanced systems we build are the ones a visitor will never notice working.",
  },
] as const

export const PROJECTS = [
  {
    id: "umbra",
    name: "Casa Umbra",
    place: "Sintra, PT",
    year: "2024",
    kind: "Private Residence",
    blurb:
      "A house carved into a north slope, drawing a single shaft of southern light through three stacked living planes.",
    tone: "from-[#1c1813] to-[#0e0c0a]",
  },
  {
    id: "meridian",
    name: "Meridian Pavilion",
    place: "Porto, PT",
    year: "2023",
    kind: "Cultural",
    blurb:
      "A weathering-steel canopy folded over a public reading garden, casting a migrating lattice of shadow across the day.",
    tone: "from-[#241b14] to-[#0e0c0a]",
  },
  {
    id: "stratum",
    name: "Stratum Offices",
    place: "Madrid, ES",
    year: "2023",
    kind: "Workplace",
    blurb:
      "Seven floor plates offset like sedimentary rock, each terrace a threshold between the city and the work within.",
    tone: "from-[#1a1714] to-[#0e0c0a]",
  },
  {
    id: "vespera",
    name: "Vespera Chapel",
    place: "Comporta, PT",
    year: "2022",
    kind: "Sacred",
    blurb:
      "A windowless cast-concrete volume lit only from above, where dusk arrives as a slow column of bronze light.",
    tone: "from-[#221c15] to-[#0e0c0a]",
  },
] as const

export const ENGAGEMENTS = [
  {
    name: "Survey",
    price: "From €12k",
    cadence: "fixed scope",
    tagline: "A grounded feasibility study.",
    features: [
      "Site & light analysis",
      "Massing concept studies",
      "Regulatory feasibility brief",
      "Cost-band estimate",
    ],
    cta: "Begin a survey",
    featured: false,
  },
  {
    name: "Full Commission",
    price: "8–12%",
    cadence: "of build cost",
    tagline: "End-to-end authorship, drawing to key.",
    features: [
      "Concept through construction",
      "Bespoke detailing & materials",
      "On-site direction",
      "Lighting & landscape integration",
      "Dedicated project lead",
    ],
    cta: "Commission the studio",
    featured: true,
  },
  {
    name: "Atelier Retainer",
    price: "On request",
    cadence: "annual",
    tagline: "For institutions building continuously.",
    features: [
      "Standing design counsel",
      "Multi-site masterplanning",
      "Priority studio capacity",
      "Material R&D access",
    ],
    cta: "Request terms",
    featured: false,
  },
] as const

export const FAQS = [
  {
    q: "Where does Qelora take on work?",
    a: "We are based in Lisbon and build across Europe, with completed commissions in nine countries. Travel and on-site direction are written into every full commission.",
  },
  {
    q: "How long does a commission take?",
    a: "A private residence typically runs eighteen to thirty months from first survey to handover. Cultural and institutional work spans longer; we set a realistic horizon at the survey stage.",
  },
  {
    q: "Do you work with our engineers and contractors?",
    a: "Gladly. We collaborate with trusted structural, services and lighting consultants, and integrate seamlessly with a client's preferred builder when one is already appointed.",
  },
  {
    q: "Can you handle planning and regulatory approval?",
    a: "Yes. Permitting, heritage liaison and environmental compliance are carried by the studio as part of a full commission, and assessed up front in every survey.",
  },
  {
    q: "What is your stance on sustainability?",
    a: "Energy, embodied carbon and longevity are first-order design constraints, not retrofits. We favour low-carbon mass, passive climate strategy and materials that age rather than expire.",
  },
] as const
