// MAISON ÉCLAT — editorial content model.

export type Product = {
  id: string
  name: string
  category: "ready-to-wear" | "accessories"
  price: string
  edition: string
  blurb: string
  tone: string // gradient tone for the editorial product plate
}

export const products: Product[] = [
  {
    id: "p1",
    name: "Côte Tailored Coat",
    category: "ready-to-wear",
    price: "€2,480",
    edition: "Atelier No. 01",
    blurb: "A sculpted wool-cashmere overcoat, cut on a forty-piece pattern.",
    tone: "linear-gradient(140deg,#1c1815,#3b2c26)",
  },
  {
    id: "p2",
    name: "Éclat Silk Slip",
    category: "ready-to-wear",
    price: "€1,190",
    edition: "Atelier No. 02",
    blurb: "Bias-cut sand-washed silk that moves like water across the runway.",
    tone: "linear-gradient(140deg,#7a3b34,#c4302b)",
  },
  {
    id: "p3",
    name: "Maison Structured Blazer",
    category: "ready-to-wear",
    price: "€1,750",
    edition: "Atelier No. 03",
    blurb: "Padded shoulder, raw inner seam — deconstruction as couture.",
    tone: "linear-gradient(140deg,#262019,#4a3a2c)",
  },
  {
    id: "p4",
    name: "Vermillion Leather Tote",
    category: "accessories",
    price: "€1,420",
    edition: "Atelier No. 04",
    blurb: "Vegetable-tanned calf, hand-burnished to a deep editorial rouge.",
    tone: "linear-gradient(140deg,#8e2a22,#c4302b)",
  },
  {
    id: "p5",
    name: "Onyx Heeled Mule",
    category: "accessories",
    price: "€890",
    edition: "Atelier No. 05",
    blurb: "An architectural 90mm heel turned by hand in our Florence workshop.",
    tone: "linear-gradient(140deg,#15120f,#2c2620)",
  },
  {
    id: "p6",
    name: "Folio Wool Scarf",
    category: "accessories",
    price: "€420",
    edition: "Atelier No. 06",
    blurb: "Double-faced merino, woven with the house's column-rule motif.",
    tone: "linear-gradient(140deg,#3a2e22,#6b4a2e)",
  },
]

export type Story = {
  kicker: string
  title: string
  excerpt: string
  byline: string
  read: string
}

export const stories: Story[] = [
  {
    kicker: "The Atelier",
    title: "Forty Hands, One Coat",
    excerpt:
      "Inside the Paris workshop where a single overcoat passes through forty pairs of hands before it earns the house label.",
    byline: "by Camille Ferrand",
    read: "8 min read",
  },
  {
    kicker: "On the Runway",
    title: "A Season Cut from Shadow",
    excerpt:
      "Our Autumn collection reads the city at dusk — long lines, deep rouge, and the architecture of restraint.",
    byline: "by Théo Marchand",
    read: "5 min read",
  },
  {
    kicker: "Portrait",
    title: "The Woman Who Wears the House",
    excerpt:
      "She is not a muse. She is an editor, a collector, a reader of rooms — and the reason every seam must be perfect.",
    byline: "by Inès Dupré",
    read: "6 min read",
  },
]

export type Tier = {
  name: string
  price: string
  cadence: string
  note: string
  perks: string[]
  featured?: boolean
}

export const tiers: Tier[] = [
  {
    name: "The Reader",
    price: "€0",
    cadence: "complimentary",
    note: "The magazine, delivered.",
    perks: [
      "The quarterly editorial issue",
      "First-look lookbooks",
      "Atelier journal access",
    ],
  },
  {
    name: "The Collector",
    price: "€240",
    cadence: "per year",
    note: "The house, with privileges.",
    perks: [
      "Everything in The Reader",
      "Private pre-season ordering",
      "Complimentary tailoring & monogram",
      "Invitations to the runway salon",
    ],
    featured: true,
  },
  {
    name: "The Patron",
    price: "By request",
    cadence: "made to measure",
    note: "The atelier, at your service.",
    perks: [
      "Everything in The Collector",
      "Dedicated personal couturier",
      "Made-to-measure commissions",
      "Private archive viewings",
    ],
  },
]

export type FaqItem = { q: string; a: string }

export const faqs: FaqItem[] = [
  {
    q: "Where is the house atelier?",
    a: "MAISON ÉCLAT is designed in Paris and made between our Paris atelier and partner workshops in Florence. Every ready-to-wear piece carries the workshop's folio number on its label.",
  },
  {
    q: "How does made-to-measure work?",
    a: "Patrons begin with a private consultation. We take twenty-two measurements, propose cloth from the seasonal collection, and deliver a first toile within three weeks. Most commissions are completed in six to eight weeks.",
  },
  {
    q: "What is your returns policy?",
    a: "Ready-to-wear may be returned within thirty days, unworn, with the house seal intact. Made-to-measure and monogrammed pieces are final sale, as each is cut to a single client.",
  },
  {
    q: "Do you ship internationally?",
    a: "Yes. Complimentary insured shipping is included worldwide, with duties pre-paid to most regions. Collector and Patron members receive priority dispatch.",
  },
]
