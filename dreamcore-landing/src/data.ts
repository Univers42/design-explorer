export type DreamCard = {
  title: string
  desc: string
  color: string
}

/* Scene-2 dream realms (from spec) */
export const dreamCards: DreamCard[] = [
  { title: "Hidden Realms", desc: "Luminous sanctuaries unseen by wandering eyes", color: "#f3cdd6" },
  { title: "Wild Solitudes", desc: "Dissolve into untamed horizons and deep calm", color: "#dcedc2" },
  { title: "Silent Havens", desc: "Remote escapes far beyond ordinary reach", color: "#c3e3f4" },
  { title: "Bespoke Quests", desc: "Journeys shaped around your vision and soul", color: "#f0e4c0" },
  { title: "Vivid Drifts", desc: "Surreal passages through breathtaking terrain", color: "#dcd2f2" },
  { title: "Mystic Crests", desc: "Timeless ridgelines wrapped in cloud and myth", color: "#f3cdd6" },
  { title: "Deep Currents", desc: "Glowing depths alive with uncharted wonder", color: "#c3e3f4" },
  { title: "Gilded Dusk", desc: "Amber horizons that stretch past all reason", color: "#f0e4c0" },
  { title: "Glassy Tides", desc: "Calm waters holding skies of pure stillness", color: "#dcedc2" },
]

export type Feature = {
  title: string
  desc: string
  tint: string
}

export const features: Feature[] = [
  {
    title: "Liquid Portals",
    desc: "Step through flowing glass thresholds that morph and refract as you move, bending light into living color.",
    tint: "#dcd2f2",
  },
  {
    title: "Iridescent Worlds",
    desc: "Every realm shimmers with chromatic gradients — rainbow spectra that shift with your gaze and never repeat.",
    tint: "#c3e3f4",
  },
  {
    title: "Dream Cartography",
    desc: "Maps drawn from memory and longing. Chart the impossible and let the impossible chart you back.",
    tint: "#f3cdd6",
  },
  {
    title: "Boundless Calm",
    desc: "Soft, slow, weightless. A dreamcore stillness engineered for wandering far past the edge of waking.",
    tint: "#dcedc2",
  },
]

export type Step = {
  no: string
  title: string
  desc: string
}

export const steps: Step[] = [
  { no: "01", title: "Approach the Portal", desc: "Stand at the curtain of liquid glass where reflection and reality blur into one." },
  { no: "02", title: "Choose a Realm", desc: "Drift the arc of dream-worlds and let one luminous card pull you inward." },
  { no: "03", title: "Step Into Wonder", desc: "Dissolve through the threshold. The world reforms around the shape of your imagining." },
]

export type Tier = {
  name: string
  price: string
  cadence: string
  blurb: string
  perks: string[]
  featured?: boolean
  tint: string
}

export const tiers: Tier[] = [
  {
    name: "Wanderer",
    price: "$0",
    cadence: "forever",
    blurb: "A first taste of the threshold.",
    perks: ["3 dream realms", "Soft-glass viewer", "Community drift", "Web access"],
    tint: "#dcedc2",
  },
  {
    name: "Dreamer",
    price: "$19",
    cadence: "/ month",
    blurb: "Wander deeper, stay longer.",
    perks: ["All 9 realms", "Iridescent rendering", "Bespoke quests", "Offline portals", "Priority dreaming"],
    featured: true,
    tint: "#dcd2f2",
  },
  {
    name: "Voyager",
    price: "$49",
    cadence: "/ month",
    blurb: "For those who never want to wake.",
    perks: ["Everything in Dreamer", "Private realm forge", "4K liquid-glass export", "Dedicated curator", "Early portals"],
    tint: "#c3e3f4",
  },
]

export type Faq = {
  q: string
  a: string
}

export const faqs: Faq[] = [
  {
    q: "What exactly is Dreamcore?",
    a: "Dreamcore is an immersive liquid-glass portal experience. You drift through scroll-driven scenes that morph, refract and shimmer — a surreal dreamscape built around wonder rather than utility.",
  },
  {
    q: "Do I need special hardware?",
    a: "No. The whole experience runs in a modern browser using GPU-accelerated backdrop blur and CSS morphing. A recent laptop or phone is plenty; reduced-motion settings are fully respected.",
  },
  {
    q: "Is the liquid-glass effect accessible?",
    a: "Yes. We pair translucent surfaces with high-contrast text, visible focus rings, keyboard-navigable controls, and an automatic calm mode when prefers-reduced-motion is on.",
  },
  {
    q: "Can I shape my own realms?",
    a: "Voyager members unlock the realm forge to author bespoke quests — tuning palette, morph cadence and ambience until a world feels like your own.",
  },
  {
    q: "How do I begin?",
    a: "Drop your email in the portal form below. We will send a single shimmering link that drops you straight at the threshold — no clutter, just wonder.",
  },
]
