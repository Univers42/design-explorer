import {
  Sunrise,
  NotebookPen,
  LineChart,
  Moon,
  Wind,
  HeartPulse,
} from "lucide-react"

export const NAV_LINKS = [
  { label: "The Method", href: "#method" },
  { label: "Daily Pages", href: "#pages" },
  { label: "Editions", href: "#editions" },
  { label: "Questions", href: "#faq" },
]

export const STATS = [
  { value: "00", suffix: "", label: "Notifications by default" },
  { value: "6", suffix: "min", label: "To set the day" },
  { value: "1", suffix: "page", label: "Read at a time" },
  { value: "AAA", suffix: "", label: "Contrast, always" },
]

export const FEATURES = [
  {
    icon: Sunrise,
    no: "01",
    title: "Morning Leaf",
    body: "Open to a single printed page. One intention, three lines, no feed. The day begins on paper, not in a scroll.",
  },
  {
    icon: NotebookPen,
    no: "02",
    title: "The Margin",
    body: "Jot in the margins like a real journal. Equilibrium keeps your hand, sets it in ink, and never reflows it away.",
  },
  {
    icon: LineChart,
    no: "03",
    title: "Slow Charts",
    body: "Growth drawn in hatching and dots, not glowing graphs. A monochrome ledger you can actually read at a glance.",
  },
  {
    icon: Moon,
    no: "04",
    title: "Evening Print",
    body: "At dusk the page sets. A calm summary, an honest line, and then the screen goes still — like closing a book.",
  },
  {
    icon: Wind,
    no: "05",
    title: "Breath Type",
    body: "Guided breathing rendered as expanding type. No animation glow — just letters that grow, hold, and release.",
  },
  {
    icon: HeartPulse,
    no: "06",
    title: "Quiet Pulse",
    body: "Mood and rest, kept as a private almanac. Yours, on this sheet, with nothing sent anywhere by default.",
  },
]

export const RITUAL = [
  {
    step: "I.",
    title: "Print the morning",
    body: "A fresh leaf each dawn. Name one thing. Equilibrium sets it in ink and stays out of your way.",
  },
  {
    step: "II.",
    title: "Annotate the day",
    body: "Add a line when something matters. The margin is yours; the type stays calm and high-contrast.",
  },
  {
    step: "III.",
    title: "Bind the week",
    body: "Sunday gathers your pages into a small printed almanac — a chapter you can re-read, slowly.",
  },
]

export const EDITIONS = [
  {
    name: "The Leaflet",
    price: "0",
    cadence: "always",
    blurb: "A single daily page to begin the practice.",
    features: [
      "Morning Leaf, one a day",
      "Margin notes, kept in ink",
      "Monochrome mood almanac",
      "Local-only, no account",
    ],
    cta: "Start reading",
    featured: false,
  },
  {
    name: "The Journal",
    price: "9",
    cadence: "month",
    blurb: "The full bound practice for everyday readers.",
    features: [
      "Everything in The Leaflet",
      "Slow Charts & weekly binding",
      "Evening Print summaries",
      "Breath Type sessions",
      "Export to true PDF / print",
    ],
    cta: "Begin the journal",
    featured: true,
  },
  {
    name: "The Folio",
    price: "19",
    cadence: "month",
    blurb: "For households and small studios keeping calm together.",
    features: [
      "Everything in The Journal",
      "Up to 5 readers, separate folios",
      "Shared evening almanac",
      "Priority quiet support",
    ],
    cta: "Open a folio",
    featured: false,
  },
]

export const FAQS = [
  {
    q: "Is Equilibrium really distraction-free?",
    a: "Yes. There are no notifications, no badges, and no infinite feed. You open to one page, you read it, you close it. The interface is deliberately quiet — high-contrast ink on paper, nothing pulsing for attention.",
  },
  {
    q: "Why does it look like a printed newspaper?",
    a: "Because reading on a calm, matte, paper-like surface is gentler on the eyes and the mind. We borrow from e-ink readers and fine print: serif type, hairline rules, halftone texture, and instant page-turns instead of glowing animations.",
  },
  {
    q: "Where is my data kept?",
    a: "On the free Leaflet edition, everything stays on your device. Paid editions sync end-to-end so your almanac follows you, but nothing is ever sold, profiled, or used to train anything. Your pages are yours.",
  },
  {
    q: "Can I export or print my pages?",
    a: "Absolutely. The Journal and Folio editions export to true PDF that prints beautifully in black and white — because a practice this calm deserves to live on actual paper, too.",
  },
  {
    q: "Does it work on e-ink tablets?",
    a: "It is built for them. Equilibrium uses no gradients, no motion blur, and step-based transitions, so it renders crisply on reMarkable, Boox, and Kindle browsers — as well as any ordinary screen.",
  },
]

export const FOOTER_LINKS = {
  Practice: ["The Method", "Daily Pages", "Breath Type", "Slow Charts"],
  Editions: ["The Leaflet", "The Journal", "The Folio", "For Studios"],
  Press: ["The Almanac", "Field Notes", "On Slow Tech", "Contact"],
}
