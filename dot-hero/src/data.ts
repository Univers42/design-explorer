import {
  ShieldCheck,
  Clock3,
  Feather,
  EyeOff,
  Heart,
  BellOff,
  Infinity as InfinityIcon,
  MessageCircle,
  Lock,
  Sunrise,
  type LucideIcon,
} from "lucide-react"

export type Feature = {
  icon: LucideIcon
  title: string
  body: string
  /** css var token for the accent hue */
  accent: string
  tag: string
}

/* Feature grid (Feature-Rich Showcase: 6 benefit cards, one hue each) */
export const features: Feature[] = [
  {
    icon: Clock3,
    title: "One message a day",
    body: "A single note, once every 24 hours. No threads, no scroll, no catching up. Just one thought, considered and sent.",
    accent: "var(--feat-blue)",
    tag: "Rhythm",
  },
  {
    icon: EyeOff,
    title: "Truly anonymous",
    body: "No names, no photos, no profile. You are a peer, not a persona. Identity is left at the door so honesty can come in.",
    accent: "var(--feat-violet)",
    tag: "Privacy",
  },
  {
    icon: Feather,
    title: "Quiet by design",
    body: "No likes, no streaks, no read receipts shouting at you. dot. is engineered to be forgettable until it matters.",
    accent: "var(--feat-emerald)",
    tag: "Calm",
  },
  {
    icon: Heart,
    title: "A single peer",
    body: "Linked with exactly one anonymous person. Not a feed of thousands — one mind, met one message at a time.",
    accent: "var(--feat-rose)",
    tag: "Connection",
  },
  {
    icon: BellOff,
    title: "Zero noise",
    body: "One gentle nudge a day, and never more. We will never invent a reason to pull you back in. Promise.",
    accent: "var(--feat-amber)",
    tag: "Focus",
  },
  {
    icon: ShieldCheck,
    title: "End-to-end private",
    body: "Messages are encrypted in transit and at rest. We cannot read them, sell them, or train on them. Ever.",
    accent: "var(--feat-cyan)",
    tag: "Trust",
  },
]

/* Problem / Solution pairs (Feature-Rich Showcase technique) */
export const problemSolution = [
  {
    problem: "Every app wants more of you.",
    solution: "dot. asks for one message, then leaves you alone.",
    icon: InfinityIcon,
  },
  {
    problem: "Endless feeds, zero connection.",
    solution: "One peer. One message. A real, slow conversation.",
    icon: MessageCircle,
  },
  {
    problem: "Your data is the product.",
    solution: "Anonymous and encrypted — there is nothing to sell.",
    icon: Lock,
  },
]

/* How it works steps */
export const steps = [
  {
    n: "01",
    icon: Sunrise,
    title: "Open dot. each morning",
    body: "A soft nudge arrives once a day. Open it when you are ready — there is no clock ticking.",
  },
  {
    n: "02",
    icon: Feather,
    title: "Write one short note",
    body: "A few words to your anonymous peer. A question, a thought, a quiet hello.",
  },
  {
    n: "03",
    icon: Heart,
    title: "Wait, and let it land",
    body: "Their reply arrives in its own time. The pause is the point — calm in the digital noise.",
  },
]

/* Comparison table (Feature-Rich Showcase technique) */
export const compare = [
  { label: "Messages per day", dot: "Exactly one", others: "Infinite" },
  { label: "Identity", dot: "Anonymous", others: "Full profile" },
  { label: "Algorithmic feed", dot: "None", others: "Always on" },
  { label: "Likes & streaks", dot: "None", others: "Everywhere" },
  { label: "Data sold or trained on", dot: "Never", others: "Usually" },
  { label: "Designed to feel", dot: "Calm", others: "Urgent" },
]

/* Pricing tiers */
export const tiers = [
  {
    name: "Quiet",
    price: "Free",
    period: "forever",
    desc: "Everything you need for one calm daily exchange.",
    features: ["One message a day", "One anonymous peer", "End-to-end encryption", "No ads, ever"],
    cta: "Start free",
    featured: false,
  },
  {
    name: "Tribe",
    price: "$4",
    period: "/ month",
    desc: "For people who want a small, trusted circle of quiet.",
    features: [
      "Up to 4 anonymous peers",
      "Choose your daily rhythm",
      "Disappearing notes",
      "Priority support",
      "Everything in Quiet",
    ],
    cta: "Join the Tribe",
    featured: true,
  },
  {
    name: "Sanctuary",
    price: "$9",
    period: "/ month",
    desc: "The fullest, calmest dot. for the deeply intentional.",
    features: [
      "Unlimited anonymous peers",
      "Themed quiet rooms",
      "Voice notes (60s)",
      "Self-host your vault",
      "Everything in Tribe",
    ],
    cta: "Go Sanctuary",
    featured: false,
  },
]

export const faqs = [
  {
    q: "Is dot. really limited to one message a day?",
    a: "Yes, by design. The single daily message is the whole philosophy. It forces every word to count and removes the compulsion to keep checking. On the free Quiet plan you send one note per peer, per day.",
  },
  {
    q: "How can it be anonymous and still feel personal?",
    a: "You are paired with a real, single human — just without names, faces, or profiles. Anonymity removes performance, not presence. Many people find it more honest than talking to friends.",
  },
  {
    q: "What happens to my messages?",
    a: "They are encrypted end-to-end, in transit and at rest. We cannot read them, we never sell them, and we never use them to train any model. With Tribe and above, notes can disappear automatically.",
  },
  {
    q: "Can I choose who my peer is?",
    a: "No — and that is intentional. Peers are matched anonymously so you meet a mind rather than a reputation. On Sanctuary you can join themed quiet rooms to shift the kind of peer you meet.",
  },
  {
    q: "Will dot. nag me with notifications?",
    a: "One gentle nudge per day, at a time you choose, and never more. There are no streaks, badges, or re-engagement tricks. dot. is built to be ignored until you want it.",
  },
]

export const stats = [
  { value: "1", label: "message a day" },
  { value: "0", label: "ads or trackers" },
  { value: "240k+", label: "quiet minds" },
  { value: "4.9", label: "App Store rating" },
]

export const navLinks = [
  { label: "Philosophy", href: "#philosophy" },
  { label: "Features", href: "#features" },
  { label: "Trust", href: "#trust" },
  { label: "Access", href: "#access" },
  { label: "Tribe", href: "#tribe" },
]
