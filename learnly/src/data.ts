import {
  Compass,
  Feather,
  Flame,
  Mountain,
  Sparkles,
  Sunrise,
  Telescope,
  Trophy,
} from "lucide-react"

/** The brand voice: learning is a journey told in chapters. */
export const BRAND = {
  name: "Learnly",
  tagline: "Every learner has a story. Start yours.",
}

/** Chapter-structured "how it works" — the learner's narrative arc. */
export const chapters = [
  {
    no: "Chapter 01",
    title: "The Spark",
    icon: Sparkles,
    body:
      "It begins with a question you can't stop asking. We meet you there — with a short, honest quiz that maps where you are and where you dream of going.",
  },
  {
    no: "Chapter 02",
    title: "The Path",
    icon: Compass,
    body:
      "No endless catalog. A single guided path appears — handcrafted lessons, ordered like scenes, each one earning the next.",
  },
  {
    no: "Chapter 03",
    title: "The Climb",
    icon: Mountain,
    body:
      "Mentors walk beside you. Projects get harder on purpose. Every plateau is written into the plot as the part where you level up.",
  },
  {
    no: "Chapter 04",
    title: "The Summit",
    icon: Trophy,
    body:
      "You ship something real. You teach it back. The credential is just the bookmark — the craft is the story you now carry.",
  },
]

/** Feature beats — what makes the journey work. */
export const features = [
  {
    icon: Feather,
    title: "Lessons that read like chapters",
    body:
      "Bite-size scenes with a clear arc. You always know where you are in the story and what the next page holds.",
  },
  {
    icon: Telescope,
    title: "A path mapped to your dream",
    body:
      "Tell us the ending you want. Learnly reverse-engineers the route and adapts it as you grow.",
  },
  {
    icon: Flame,
    title: "Mentors who know your plot",
    body:
      "Real humans who remember chapter one. Weekly check-ins, code reviews, and the occasional pep talk.",
  },
  {
    icon: Sunrise,
    title: "Momentum, not streaks",
    body:
      "We celebrate progress over pressure. Pick the story back up whenever life lets you — your place is saved.",
  },
]

/** Reader testimonials — the emotional proof. */
export const stories = [
  {
    quote:
      "I'd quit three courses before. Learnly made it feel like a book I couldn't put down. Eleven weeks later I shipped my first app.",
    name: "Maya Okonkwo",
    role: "Career-switcher → Frontend Engineer",
    chapter: "Now in Chapter 04",
  },
  {
    quote:
      "The path knew what I needed before I did. Every lesson built on the last like a plot I trusted.",
    name: "Diego Ramos",
    role: "Self-taught designer",
    chapter: "Now in Chapter 03",
  },
  {
    quote:
      "My mentor remembered the goal I whispered in week one and held me to it. That changed everything.",
    name: "Priya Nair",
    role: "Data analyst → ML Practitioner",
    chapter: "Graduated",
  },
]

export const stats = [
  { value: "2.1M", label: "stories begun" },
  { value: "94%", label: "finish their path" },
  { value: "180+", label: "guided journeys" },
  { value: "4.9★", label: "learner rating" },
]

/** Pricing — chapters of access. */
export const plans = [
  {
    name: "The Prologue",
    price: "Free",
    period: "forever",
    tagline: "Open the book. See if the story pulls you in.",
    features: [
      "First chapter of any path",
      "Community reading room",
      "Weekly story prompt",
      "Progress that's saved",
    ],
    cta: "Start the prologue",
    highlight: false,
  },
  {
    name: "The Journey",
    price: "$24",
    period: "/ month",
    tagline: "The full arc — guided, mentored, finished.",
    features: [
      "Every guided path, unlocked",
      "A mentor who knows your plot",
      "Real projects + code review",
      "Verified credential on summit",
      "Offline reading mode",
    ],
    cta: "Begin your journey",
    highlight: true,
  },
  {
    name: "The Library",
    price: "$59",
    period: "/ month",
    tagline: "For teams writing chapters together.",
    features: [
      "Everything in The Journey",
      "Up to 10 storytellers",
      "Shared progress dashboard",
      "Team mentor + cohort events",
      "Priority support",
    ],
    cta: "Outfit your team",
    highlight: false,
  },
]

export const faqs = [
  {
    q: "I've started courses before and never finished. Why is this different?",
    a: "Because Learnly is built like a story, not a syllabus. Each lesson ends on a small cliffhanger that earns the next, your place is always saved, and a real mentor remembers where your plot is heading. Completion is the default, not the exception — 94% of learners finish their path.",
  },
  {
    q: "How does the personalized path work?",
    a: "You tell us the ending you want — a job, a project, a skill. A short quiz maps your starting point, and Learnly assembles a single ordered path scene by scene. As you grow, the path quietly rewrites itself so the difficulty always meets you where you are.",
  },
  {
    q: "Are the mentors real people?",
    a: "Yes — every Journey and Library member is paired with a working practitioner. They review your projects, run weekly check-ins, and hold you to the goal you set in Chapter 01. No bots in the mentor seat.",
  },
  {
    q: "Can I learn at my own pace?",
    a: "Completely. We track momentum, not streaks — there's no guilt meter. Pick the story back up after a day or a month and you'll land exactly on the page you left.",
  },
  {
    q: "What do I get at the end?",
    a: "A shipped, real project you can show, a verified credential, and the craft itself. The certificate is the bookmark; the story is yours to keep.",
  },
]
