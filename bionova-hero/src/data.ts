export const HLS = {
  main: "https://stream.mux.com/1RdbcBtpEUK6501pc6yaIvwo9UfSnOg02k1uHxat00xR3w.m3u8",
  locations:
    "https://stream.mux.com/t1TbTB8M1VYHkhxBuap4A8Vm1x015HTHyuQxqchDBago.m3u8",
  scientists:
    "https://stream.mux.com/6yvj9SR5bjmXq9N3ak7gy427RwUs8R2ZoH4ndA7Q1018.m3u8",
} as const

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Offerings", href: "#offerings" },
  { label: "Pricing", href: "#pricing" },
  { label: "Blog", href: "#blog" },
]

export const PARTNERS = ["Headway", "brightline", "hazel", "G&STC"]

export const OFFERINGS = [
  {
    title: "Venture strategy",
    body: "Translate breakthrough science into a fundable, defensible company. We pressure-test the thesis, map the market and build the story investors believe.",
  },
  {
    title: "Scientific diligence",
    body: "Independent technical review by domain experts — target validation, data integrity and IP landscape — so you raise and deploy capital with conviction.",
  },
  {
    title: "Operating partners",
    body: "Hands-on operators embedded with your team to stand up GxP processes, hire scientific leadership and run your first clinical milestones.",
  },
  {
    title: "Capital access",
    body: "Warm introductions across our network of bio-specialist funds, family offices and strategics — matched to your stage, modality and geography.",
  },
]

export const STATS = [
  { value: "34", label: "scientists in residence" },
  { value: "$1.2B", label: "raised by portfolio ventures" },
  { value: "60+", label: "bioventures launched" },
  { value: "9", label: "global research hubs" },
]

export const PRICING = [
  {
    name: "Explore",
    price: "$0",
    cadence: "intro call",
    tagline: "For founders mapping the path from lab to company.",
    features: [
      "45-minute strategy session",
      "Opportunity scorecard",
      "Curated reading list",
      "Network warm-intro (1)",
    ],
    cta: "Book intro",
    featured: false,
  },
  {
    name: "Build",
    price: "$12k",
    cadence: "per month",
    tagline: "For teams actively standing up their bioventure.",
    features: [
      "Dedicated operating partner",
      "Weekly venture strategy",
      "Scientific diligence package",
      "Fundraise narrative + deck",
      "Unlimited network intros",
    ],
    cta: "Request a call",
    featured: true,
  },
  {
    name: "Scale",
    price: "Custom",
    cadence: "tailored",
    tagline: "For funded companies hitting clinical milestones.",
    features: [
      "Embedded operating team",
      "GxP process build-out",
      "Scientific leadership hiring",
      "Board + investor support",
      "Priority capital access",
    ],
    cta: "Talk to us",
    featured: false,
  },
]

export const FAQS = [
  {
    q: "What kinds of companies do you work with?",
    a: "Pre-seed to Series B life-science companies across therapeutics, diagnostics, tools and bio-manufacturing. The common thread is real science and a team ready to build.",
  },
  {
    q: "How is Bionova different from a traditional consultancy?",
    a: "We embed operators alongside your team rather than delivering a slide deck and leaving. Our partners have founded, funded and exited bioventures themselves.",
  },
  {
    q: "Do you take equity?",
    a: "We offer both retainer and equity-aligned engagements. For early-stage builds we frequently blend the two so incentives stay pointed at the same outcome.",
  },
  {
    q: "How fast can we start?",
    a: "Most engagements kick off within two weeks of an intro call. Explore sessions can usually be booked for the same week.",
  },
]
