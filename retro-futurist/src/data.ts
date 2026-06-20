export const clients = [
  "Northwind",
  "Hypergrid",
  "Lumière",
  "Studio Nine",
  "Halcyon",
  "Vantage",
  "Neon Foundry",
  "Cassette",
]

export type Capability = {
  index: string
  title: string
  desc: string
}

export const capabilities: Capability[] = [
  {
    index: "01",
    title: "Brand systems",
    desc: "Identity, motion language and design systems engineered to scale across every surface — from launch film to favicon.",
  },
  {
    index: "02",
    title: "Cinematic film",
    desc: "Direction, generative footage and post — broadcast-grade reels that move at the speed of the feed without losing the soul.",
  },
  {
    index: "03",
    title: "Interface & web",
    desc: "Sites and product UIs with real interaction craft — scroll, scrub and state that feel inevitable, never decorative.",
  },
  {
    index: "04",
    title: "A.R.I.A intelligence",
    desc: "Our adaptive response agent threads through every project — pacing edits, drafting copy and learning your taste.",
  },
  {
    index: "05",
    title: "Sound & score",
    desc: "Original synthwave-adjacent scoring and sound design, mixed for headphones, cinemas and the algorithm alike.",
  },
  {
    index: "06",
    title: "Launch strategy",
    desc: "Narrative, sequencing and the unfair-advantage details that turn a drop into a moment people talk about.",
  },
]

export type Work = {
  title: string
  client: string
  tag: string
  gradient: [string, string]
}

export const works: Work[] = [
  { title: "Neon Tokyo", client: "Hypergrid", tag: "Film", gradient: ["#ff2db9", "#5b6dff"] },
  { title: "Afterglow OS", client: "Cassette", tag: "Product", gradient: ["#2df0ff", "#5b6dff"] },
  { title: "Chromewave", client: "Neon Foundry", tag: "Identity", gradient: ["#ffb13d", "#ff2db9"] },
  { title: "Signal Lost", client: "Halcyon", tag: "Film", gradient: ["#5b6dff", "#2df0ff"] },
  { title: "Hyperdrive", client: "Vantage", tag: "Campaign", gradient: ["#ff2db9", "#ffb13d"] },
  { title: "Vapor Atlas", client: "Studio Nine", tag: "Web", gradient: ["#2df0ff", "#ff2db9"] },
]

export type Tier = {
  name: string
  blurb: string
  monthly: number
  yearly: number
  featured?: boolean
  perks: string[]
}

export const tiers: Tier[] = [
  {
    name: "Signal",
    blurb: "A focused sprint for a single launch moment.",
    monthly: 6,
    yearly: 60,
    perks: [
      "One brand or film deliverable",
      "2-week dedicated sprint",
      "A.R.I.A draft pass included",
      "1080p + social cutdowns",
    ],
  },
  {
    name: "Mainframe",
    blurb: "Ongoing partner for teams shipping every month.",
    monthly: 18,
    yearly: 180,
    featured: true,
    perks: [
      "Full creative system",
      "Continuous film + web output",
      "4K masters, watermark-free",
      "A.R.I.A tuned to your taste",
      "Priority render queue",
    ],
  },
  {
    name: "Overdrive",
    blurb: "Embedded studio for brands operating at scale.",
    monthly: 0,
    yearly: 0,
    perks: [
      "Dedicated multi-disciplinary pod",
      "Custom-trained A.R.I.A model",
      "SSO, audit logs & SLAs",
      "API & render pipeline",
      "Named creative director",
    ],
  },
]

export type Faq = { q: string; a: string }

export const faqs: Faq[] = [
  {
    q: "What exactly is A.R.I.A?",
    a: "A.R.I.A — Adaptive Response Interface Agent — is Mainframe's in-house intelligence. It paces edits, drafts copy in your voice and learns the patterns behind your taste, so the human team spends their hours on craft instead of busywork.",
  },
  {
    q: "Can we keep full rights to the work?",
    a: "Always. On the Mainframe and Overdrive plans every frame, file and source asset is yours — commercial, watermark-free, with complete usage rights and editable project files.",
  },
  {
    q: "How fast can you turn a project around?",
    a: "A Signal sprint ships a launch-ready deliverable in two weeks. Ongoing Mainframe partners get continuous output with a priority render queue measured in hours, not days.",
  },
  {
    q: "Do you train models on our footage?",
    a: "Never without explicit opt-in. Your uploads stay private, and Overdrive can run with a custom-trained, zero-retention model that lives inside your own perimeter.",
  },
  {
    q: "What does the cinematic hero actually do?",
    a: "Move your cursor left and right across the hero — you're scrubbing the timeline of a generated shot by hand. It's the same hands-on, frame-level control we bring to every project.",
  },
]
