import {
  Rocket,
  Trophy,
  Sparkles,
  Globe2,
  Cpu,
  Leaf,
  HeartHandshake,
  Coins,
} from "lucide-react"

export const navLinks = [
  { label: "Prizes", href: "#prizes" },
  { label: "Categories", href: "#categories" },
  { label: "Jury", href: "#jury" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
]

export const prizes = [
  {
    icon: Trophy,
    title: "Grand Prize",
    amount: "$250K",
    blurb: "Non-dilutive cash, a year of mentorship and a launch on the main stage.",
    c1: "#fde68a",
    c2: "#fdba74",
  },
  {
    icon: Rocket,
    title: "Rising Star",
    amount: "$120K",
    blurb: "For pre-seed ventures with traction that bends the curve upward.",
    c1: "#c4b5fd",
    c2: "#8b5cf6",
  },
  {
    icon: Globe2,
    title: "Global Impact",
    amount: "$90K",
    blurb: "Ventures expanding into new markets with measurable social good.",
    c1: "#a5f3fc",
    c2: "#38bdf8",
  },
  {
    icon: Sparkles,
    title: "People's Choice",
    amount: "$40K",
    blurb: "Voted by the community across 40+ countries during finals week.",
    c1: "#fbcfe8",
    c2: "#f472b6",
  },
]

export const categories = [
  { icon: Cpu, name: "Frontier AI", count: "312 entries", c1: "#c4b5fd", c2: "#8b5cf6" },
  { icon: Leaf, name: "Climate & Energy", count: "248 entries", c1: "#a7f3d0", c2: "#6ee7b7" },
  { icon: HeartHandshake, name: "Health & Bio", count: "190 entries", c1: "#fbcfe8", c2: "#f472b6" },
  { icon: Coins, name: "Fintech", count: "276 entries", c1: "#fde68a", c2: "#fdba74" },
  { icon: Globe2, name: "Consumer", count: "204 entries", c1: "#a5f3fc", c2: "#38bdf8" },
  { icon: Rocket, name: "Deep Tech", count: "158 entries", c1: "#ddd6fe", c2: "#a78bfa" },
]

export const stats = [
  { value: "$2.4M", label: "in prizes" },
  { value: "1,400+", label: "ventures" },
  { value: "40", label: "countries" },
  { value: "96%", label: "still funded" },
]

export const jury = [
  { name: "Maya Okonkwo", role: "Partner, Orbit Capital", initials: "MO", c1: "#c4b5fd", c2: "#8b5cf6" },
  { name: "Diego Alvarez", role: "Founder, Helio Labs", initials: "DA", c1: "#a5f3fc", c2: "#38bdf8" },
  { name: "Sara Lindqvist", role: "CTO, Northstar AI", initials: "SL", c1: "#fbcfe8", c2: "#f472b6" },
  { name: "Tomas Reyes", role: "GP, Comet Ventures", initials: "TR", c1: "#fde68a", c2: "#fdba74" },
]

export const tiers = [
  {
    name: "Spark",
    price: "Free",
    tagline: "Get your venture on the radar.",
    features: ["1 category entry", "Community voting access", "Digital finalist badge", "Newsletter spotlight"],
    cta: "Start free",
    featured: false,
  },
  {
    name: "Orbit",
    price: "$149",
    tagline: "The serious contender package.",
    features: ["3 category entries", "Jury feedback report", "Pitch coaching session", "Investor demo-day pass", "Priority review"],
    cta: "Go Orbit",
    featured: true,
  },
  {
    name: "Stellar",
    price: "$390",
    tagline: "Everything to win the room.",
    features: ["Unlimited entries", "1:1 mentor matching", "Main-stage pitch slot", "Press & PR kit", "Lifetime alumni network"],
    cta: "Reach Stellar",
    featured: false,
  },
]

export const faqs = [
  {
    q: "Who can apply to Stellar Launch?",
    a: "Any venture incorporated in the last six years with a working product or compelling prototype. Solo founders and full teams are both welcome.",
  },
  {
    q: "Is the prize money equity-free?",
    a: "Yes. Every cash prize is non-dilutive. We take no equity, no warrants and no board seat — the capital is yours to deploy.",
  },
  {
    q: "When do submissions close?",
    a: "The entry window closes 30 days after launch. Finalists are notified two weeks later, and the awards night caps the season.",
  },
  {
    q: "Can I enter more than one category?",
    a: "On the Orbit tier you can enter up to three categories, and Stellar tier unlocks unlimited entries across the board.",
  },
  {
    q: "What does the jury look for?",
    a: "Traction, defensibility and the size of the dent you intend to make in the universe. Storytelling counts — make us believe.",
  },
]
