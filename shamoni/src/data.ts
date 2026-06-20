export const NAV = [
  { label: "WORLD", href: "#world" },
  { label: "POWERS", href: "#powers" },
  { label: "GALLERY", href: "#gallery" },
  { label: "PLANS", href: "#plans" },
  { label: "FAQ", href: "#faq" },
]

export const STATS = [
  { value: "256", label: "SPRITES SHIPPED" },
  { value: "48", label: "GAMES JAMMED" },
  { value: "1.2M", label: "COINS COLLECTED" },
  { value: "16", label: "BIT, ALWAYS" },
]

export type Power = {
  title: string
  desc: string
  tag: string
  color: "magenta" | "cyan" | "lime" | "gold" | "violet"
}

export const POWERS: Power[] = [
  {
    title: "SPRITE FORGE",
    desc: "Hand-pixeled characters, tilesets and animations exported in clean spritesheets. Every frame snapped to the grid.",
    tag: "ART",
    color: "magenta",
  },
  {
    title: "8-BIT BRANDING",
    desc: "Logos, mascots and UI kits with that arcade-cabinet soul. Limited palettes, maximum personality.",
    tag: "BRAND",
    color: "cyan",
  },
  {
    title: "CHIPTUNE FX",
    desc: "Bleeps, blips and boss-fight anthems composed in true square-wave glory to score your world.",
    tag: "AUDIO",
    color: "lime",
  },
  {
    title: "LEVEL DESIGN",
    desc: "Pixel-perfect worlds, hidden warp zones and secret rooms engineered for that one-more-go feeling.",
    tag: "WORLD",
    color: "gold",
  },
  {
    title: "MOTION PIXELS",
    desc: "Frame-by-frame sprite animation and juicy game feel. Screen shake included, free of charge.",
    tag: "ANIM",
    color: "violet",
  },
  {
    title: "WEB ARCADE",
    desc: "Playable web demos and retro landing sites that load fast and feel like dropping a coin.",
    tag: "WEB",
    color: "magenta",
  },
]

export type Plan = {
  name: string
  price: string
  blurb: string
  perks: string[]
  featured?: boolean
  color: "cyan" | "magenta" | "gold"
}

export const PLANS: Plan[] = [
  {
    name: "1UP",
    price: "$0",
    blurb: "Insert coin. Kick the tires.",
    perks: ["1 sprite request / mo", "Community arcade", "PNG exports", "Press Start license"],
    color: "cyan",
  },
  {
    name: "POWER-UP",
    price: "$49",
    blurb: "For indie devs on a streak.",
    perks: ["Unlimited sprites", "Animated sheets", "Chiptune pack", "Priority queue", "Source files"],
    featured: true,
    color: "magenta",
  },
  {
    name: "BOSS MODE",
    price: "$199",
    blurb: "Full studio firepower.",
    perks: ["Everything in POWER-UP", "Dedicated pixel artist", "Custom engine work", "Brand world kit", "Same-day rush"],
    color: "gold",
  },
]

export const FAQS = [
  {
    q: "WHAT EXACTLY DOES SHAMONI MAKE?",
    a: "We are a retro pixel-art creative studio. We craft sprites, tilesets, mascots, chiptune music and playable web arcades for indie games and nostalgia-driven brands.",
  },
  {
    q: "DO YOU WORK IN 8-BIT OR 16-BIT?",
    a: "Both, and everything between. We pick a limited palette and a target resolution per project, then keep every pixel snapped to that grid for authentic crunch.",
  },
  {
    q: "CAN I GET SOURCE FILES?",
    a: "Yes. POWER-UP and BOSS MODE plans include layered source files, spritesheets, palettes and export presets so your team can keep playing.",
  },
  {
    q: "HOW FAST IS A TYPICAL DROP?",
    a: "A single sprite set lands in 2-4 days. BOSS MODE unlocks same-day rush for those last-minute boss fights before launch.",
  },
  {
    q: "IS THERE A REFUND IF I MISS THE HIGH SCORE?",
    a: "If the first draft does not spark joy we iterate free until it does. No high score, no charge — that is the SHAMONI guarantee.",
  },
]

export const GALLERY = [
  { name: "GOBLIN KING", tag: "BOSS", color: "magenta" },
  { name: "STAR RUNNER", tag: "HERO", color: "cyan" },
  { name: "SLIME-9000", tag: "ENEMY", color: "lime" },
  { name: "COIN VAULT", tag: "ITEM", color: "gold" },
  { name: "GHOST BYTE", tag: "ENEMY", color: "violet" },
  { name: "MEGA TANK", tag: "BOSS", color: "magenta" },
  { name: "PIXIE BOT", tag: "HERO", color: "cyan" },
  { name: "LAVA WORLD", tag: "TILE", color: "gold" },
] as const
