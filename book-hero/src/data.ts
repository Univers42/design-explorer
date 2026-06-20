import {
  BookOpen,
  Headphones,
  Feather,
  Sparkles,
  Quote,
  Globe2,
  type LucideIcon,
} from "lucide-react"

export const NAV_LINKS = [
  { label: "The Book", href: "#book" },
  { label: "Excerpt", href: "#excerpt" },
  { label: "Praise", href: "#praise" },
  { label: "Editions", href: "#editions" },
  { label: "FAQ", href: "#faq" },
] as const

export type Feature = {
  icon: LucideIcon
  title: string
  body: string
}

export const FEATURES: Feature[] = [
  {
    icon: Feather,
    title: "A voice like cut glass",
    body: "Three years in the writing, every sentence polished until the light passes clean through it.",
  },
  {
    icon: Globe2,
    title: "A world you can see through",
    body: "The glass city of Vellmire — transparent towers, secret reflections, and a heroine who refuses to break.",
  },
  {
    icon: Headphones,
    title: "Narrated by the author",
    body: "The audiobook is read by Mara Voss herself, recorded in a single luminous take.",
  },
  {
    icon: Sparkles,
    title: "A collector's object",
    body: "The first edition is foil-stamped, sprayed-edge, and signed — a book made to be held to the window.",
  },
]

export type Stat = { value: string; label: string }

export const STATS: Stat[] = [
  { value: "#1", label: "Indie Bestseller" },
  { value: "412", label: "Luminous pages" },
  { value: "4.9", label: "Average rating" },
  { value: "27", label: "Languages" },
]

export type Praise = {
  quote: string
  source: string
  outlet: string
}

export const PRAISE: Praise[] = [
  {
    quote:
      "A debut so clear and so cutting it leaves a mark. I read it through a single rainy night and saw my own reflection in it.",
    source: "The Atlas Review",
    outlet: "Featured",
  },
  {
    quote:
      "Voss writes like she's polishing a pane until it disappears. Book Hero is the most luminous fantasy of the year.",
    source: "Halcyon Books Monthly",
    outlet: "Editor's Pick",
  },
  {
    quote:
      "Transparent, fragile, unbreakable. The glass city of Vellmire is the most beautiful setting I've stepped into in a decade.",
    source: "Lumen Literary",
    outlet: "5 / 5",
  },
]

export type Edition = {
  name: string
  price: string
  tagline: string
  features: string[]
  cta: string
  highlight?: boolean
}

export const EDITIONS: Edition[] = [
  {
    name: "Digital",
    price: "$9",
    tagline: "Read it tonight",
    features: [
      "ePub + Kindle + PDF",
      "DRM-free, yours forever",
      "Bonus glossary of Vellmire",
      "Instant delivery",
    ],
    cta: "Get the eBook",
  },
  {
    name: "Collector's First Edition",
    price: "$39",
    tagline: "The frosted-glass object",
    features: [
      "Foil-stamped hardcover",
      "Sprayed iridescent edges",
      "Signed by Mara Voss",
      "Numbered 1 of 2,000",
      "Free worldwide shipping",
    ],
    cta: "Pre-order the edition",
    highlight: true,
  },
  {
    name: "Listen + Read",
    price: "$24",
    tagline: "Both ways through the glass",
    features: [
      "Author-narrated audiobook",
      "Complete eBook bundle",
      "Behind-the-pages commentary",
      "Lifetime updates",
    ],
    cta: "Get the bundle",
  },
]

export type Faq = { q: string; a: string }

export const FAQS: Faq[] = [
  {
    q: "When does Book Hero ship?",
    a: "Digital editions are delivered instantly. The Collector's First Edition ships the week of release — pre-orders are guaranteed a number from the first print run of 2,000.",
  },
  {
    q: "Is the audiobook really read by the author?",
    a: "Yes. Mara Voss recorded all 11 hours herself across four nights. It is the only narration we will ever release.",
  },
  {
    q: "Can I read a sample before buying?",
    a: "Of course — the entire first chapter is on this page, in the Excerpt section. No email required.",
  },
  {
    q: "Do you ship internationally?",
    a: "We ship the physical edition to 41 countries with free worldwide shipping on the Collector's First Edition.",
  },
  {
    q: "Is there a content note?",
    a: "Book Hero is a lyrical fantasy suitable for ages 14+. Themes of grief and resilience are handled gently. A full content note is included with every copy.",
  },
]

export const EXCERPT = {
  chapter: "Chapter One",
  title: "The Pane",
  paragraphs: [
    "The city of Vellmire was made entirely of glass, and so was Sera. Not literally — she bled like anyone — but people looked through her the way they looked through a window, expecting to see something better on the other side.",
    "On the morning the towers began to fog, she was the only one who noticed. A breath of grey crept up the eastern spire, and where it touched, the glass stopped being clear. It became a mirror. And in the mirror, the city saw itself for the first time, and did not like what it found.",
    "Sera pressed her palm to the cold pane and felt it answer. Somewhere beneath the frost, a heartbeat. Hers, or the city's, she could never afterwards say.",
  ],
}

export const AUTHOR = {
  name: "Mara Voss",
  role: "Author of Book Hero",
  bio: "Mara Voss writes luminous fantasy from a glass-roofed studio overlooking the harbour. Book Hero is her debut novel — three years in the making, and the first of the Vellmire trilogy.",
}

export const ICON_BOOK = BookOpen
export const ICON_QUOTE = Quote
