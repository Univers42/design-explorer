/* Content for Scribblepost — hand-drawn social media post generator. */

export type Post = {
  id: string
  network: "instagram" | "twitter" | "linkedin" | "tiktok"
  handle: string
  body: string
  tone: string
  color: string // tailwind bg class via CSS var
  rotation: string // utility class
  likes: number
  comments: number
  pin?: boolean
  tape?: boolean
}

export const NETWORK_LABEL: Record<Post["network"], string> = {
  instagram: "Instagram",
  twitter: "X / Twitter",
  linkedin: "LinkedIn",
  tiktok: "TikTok",
}

export const posts: Post[] = [
  {
    id: "p1",
    network: "instagram",
    handle: "@maple.studio",
    body: "New drop! 🍁 Hand-bound notebooks, made the slow way. Swipe for the messy desk that made them.",
    tone: "Playful",
    color: "var(--peach)",
    rotation: "rot-l",
    likes: 1284,
    comments: 96,
    pin: true,
  },
  {
    id: "p2",
    network: "twitter",
    handle: "@buildinpublic",
    body: "Shipped a whole week of posts in 4 minutes. Wrote one sentence. The robot doodled the rest. Wild times.",
    tone: "Casual",
    color: "var(--sky)",
    rotation: "rot-r",
    likes: 642,
    comments: 41,
  },
  {
    id: "p3",
    network: "linkedin",
    handle: "Priya — Founder",
    body: "Lesson 7 of building a tiny brand: people don't buy polish. They buy the pencil marks. Show your process.",
    tone: "Thought-leader",
    color: "var(--mint)",
    rotation: "rot-l2",
    likes: 918,
    comments: 130,
    tape: true,
  },
  {
    id: "p4",
    network: "tiktok",
    handle: "@coffee.scribbles",
    body: "POV: your latte art finally worked on the FIRST try ☕✨ (sound on for the gasp)",
    tone: "Trendy",
    color: "var(--lilac)",
    rotation: "rot-r2",
    likes: 23400,
    comments: 812,
  },
  {
    id: "p5",
    network: "instagram",
    handle: "@the.plant.corner",
    body: "Repotting Sunday 🌿 Three new homes, zero clean hands. Which one's your favourite?",
    tone: "Warm",
    color: "var(--postit)",
    rotation: "rot-l",
    likes: 3050,
    comments: 204,
    tape: true,
  },
]

export type Feature = {
  title: string
  body: string
  emoji: string
  color: string
}

export const features: Feature[] = [
  {
    emoji: "✏️",
    title: "One idea → a week of posts",
    body: "Type a single rough thought. Scribblepost sketches out a full week of captions, hooks and hashtags in your voice.",
    color: "var(--postit)",
  },
  {
    emoji: "🎨",
    title: "Doodle-it-yourself templates",
    body: "Forty hand-drawn layouts you can recolour, restyle and scribble on. Every export looks made by a human, not a machine.",
    color: "var(--mint)",
  },
  {
    emoji: "📅",
    title: "Pin it to the calendar",
    body: "Drag posts onto a paper planner. Approve, reschedule and auto-publish to every network from one cork-board.",
    color: "var(--sky)",
  },
  {
    emoji: "💬",
    title: "Replies that sound like you",
    body: "Suggested comebacks for every comment, kept warm and human. You stay in charge — it just hands you the pencil.",
    color: "var(--peach)",
  },
]

export type Step = {
  n: string
  title: string
  body: string
}

export const steps: Step[] = [
  {
    n: "01",
    title: "Sketch a thought",
    body: "Jot one messy idea, drop a photo, or paste a link. No outline, no polish — just the napkin version.",
  },
  {
    n: "02",
    title: "Pick a vibe",
    body: "Choose a tone and a hand-drawn template. Watch a whole grid of posts get drawn out in front of you.",
  },
  {
    n: "03",
    title: "Pin & publish",
    body: "Tweak the bits you love, scribble out the rest, then send the week off to every feed at once.",
  },
]

export type Plan = {
  name: string
  price: string
  cadence: string
  blurb: string
  features: string[]
  cta: string
  featured?: boolean
  color: string
}

export const plans: Plan[] = [
  {
    name: "Doodler",
    price: "$0",
    cadence: "forever",
    blurb: "For the solo scribbler testing the waters.",
    features: ["15 posts / month", "3 hand-drawn templates", "1 connected account", "Watermark export"],
    cta: "Start scribbling",
    color: "var(--sky)",
  },
  {
    name: "Studio",
    price: "$18",
    cadence: "/ month",
    blurb: "For makers shipping a feed every single week.",
    features: ["Unlimited posts", "All 40 templates", "5 connected accounts", "Paper planner + auto-publish", "No watermark"],
    cta: "Pick Studio",
    featured: true,
    color: "var(--postit)",
  },
  {
    name: "Atelier",
    price: "$49",
    cadence: "/ month",
    blurb: "For tiny teams running many little brands.",
    features: ["Everything in Studio", "10 seats", "Brand voice presets", "Client approvals", "Priority pencils"],
    cta: "Go Atelier",
    color: "var(--mint)",
  },
]

export type Faq = { q: string; a: string }

export const faqs: Faq[] = [
  {
    q: "Does everything really look hand-drawn?",
    a: "Yes — every template, border and icon is an actual sketch. Exports keep the wobble, the paper grain and the little imperfections that make people stop scrolling.",
  },
  {
    q: "Which networks can I publish to?",
    a: "Instagram, X / Twitter, LinkedIn, TikTok and Pinterest. Connect an account, drag a post onto the planner, and Scribblepost ships it at the time you pick.",
  },
  {
    q: "Will it sound like a robot wrote it?",
    a: "No. You teach it your voice with a few of your own posts. After that it drafts in your tone — you just nudge the words you'd never say.",
  },
  {
    q: "Can I cancel whenever?",
    a: "Anytime, no guilt trip. Your scribbles stay exportable for 30 days after you leave, so nothing gets thrown in the bin.",
  },
]
