export type Sticker = {
  emoji: string
  top: string
  left: string
  rot: number
  size: string
  anim: string
}

export const navLinks = [
  { label: "gallery", href: "#gallery" },
  { label: "drops", href: "#drops" },
  { label: "passes", href: "#passes" },
  { label: "faq", href: "#faq" },
  { label: "join", href: "#join" },
]

export const marqueeWords = [
  "DROP YOUR PIXELS",
  "GLITCH THE GRID",
  "TOO MUCH IS PERFECT",
  "CHAOS IS CURATED",
  "SELL TO THE FERAL INTERNET",
  "MAXIMALISM OR DEATH",
  "MORE IS MORE IS MORE",
]

export type Art = {
  id: number
  title: string
  artist: string
  price: string
  tag: string
  rot: number
  bg: string
  fg: string
}

export const artworks: Art[] = [
  { id: 1, title: "FERAL CHERUB", artist: "@glitchbaby", price: "0.8 ETH", tag: "1/1", rot: -3, bg: "var(--color-chaos-pink)", fg: "var(--color-chaos-cyan)" },
  { id: 2, title: "DIAL-UP DREAM", artist: "@modem99", price: "$420", tag: "EDITION", rot: 2, bg: "var(--color-chaos-blue)", fg: "var(--color-chaos-yellow)" },
  { id: 3, title: "NOISE SAINT", artist: "@staticgod", price: "1.2 ETH", tag: "1/1", rot: -2, bg: "var(--color-chaos-green)", fg: "var(--color-ink)" },
  { id: 4, title: "SUGAR CRASH", artist: "@candievoid", price: "$199", tag: "OPEN", rot: 4, bg: "var(--color-chaos-yellow)", fg: "var(--color-chaos-purple)" },
  { id: 5, title: "404 ANGEL", artist: "@notfound", price: "0.5 ETH", tag: "1/1", rot: -4, bg: "var(--color-chaos-purple)", fg: "var(--color-chaos-green)" },
  { id: 6, title: "MAXED OUT", artist: "@morecore", price: "$888", tag: "EDITION", rot: 3, bg: "var(--color-chaos-orange)", fg: "var(--color-ink)" },
]

export type Plan = {
  name: string
  price: string
  tagline: string
  perks: string[]
  bg: string
  featured?: boolean
}

export const plans: Plan[] = [
  {
    name: "LURKER",
    price: "$0",
    tagline: "scroll the chaos, touch nothing",
    perks: ["browse the whole feral feed", "❤️ + repost art", "weekly drop alerts", "1 collab DM / month"],
    bg: "var(--color-chaos-cyan)",
  },
  {
    name: "GREMLIN",
    price: "$14",
    tagline: "for the terminally posting",
    perks: ["upload UNLIMITED pixels", "0% cut on your first 10 sales", "sticker-pack profile skin", "drop scheduler + hype tools", "verified gremlin badge"],
    bg: "var(--color-chaos-pink)",
    featured: true,
  },
  {
    name: "OVERLORD",
    price: "$59",
    tagline: "own a wing of the gallery",
    perks: ["everything in GREMLIN", "custom collection storefront", "front-page drop slots", "API + bulk minting", "human concierge, no bots"],
    bg: "var(--color-chaos-yellow)",
  },
]

export const faqs = [
  {
    q: "is this actually a real gallery or just vibes?",
    a: "both. ARTCORE is a working storefront for digital art — 1/1s, editions, open drops — wrapped in a UI that refuses to be calm. real sales, real payouts, maximum noise.",
  },
  {
    q: "do i need crypto?",
    a: "nope. card, wallet, or chain — your call. we list prices in $ and ETH so collectors and degens are equally fed.",
  },
  {
    q: "why does everything wobble and clash?",
    a: "because minimalism is a personality trait we don't have. the chaos is intentional and tuned to stay usable — every clickable still clicks, contrast still passes, and reduced-motion calms it all down.",
  },
  {
    q: "what's your cut?",
    a: "GREMLIN tier eats 0% on your first ten sales, then a flat 8% after. no surprise fees, no hidden gas markup, no nonsense.",
  },
  {
    q: "can i make my profile even louder?",
    a: "yes and we encourage it. sticker packs, custom cursors, glitch banners, auto-marquee bios. if it makes a Swiss designer cry, ship it.",
  },
]

export const stats = [
  { value: "47K", label: "feral artists" },
  { value: "1.9M", label: "pixels sold" },
  { value: "∞", label: "chill applied" },
  { value: "0%", label: "boring" },
]
