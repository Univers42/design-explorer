import {
  Mic,
  Sparkles,
  Layers,
  Languages,
  ImagePlus,
  Presentation,
  type LucideIcon,
} from "lucide-react"

export type Feature = {
  icon: LucideIcon
  title: string
  desc: string
}

export const features: Feature[] = [
  {
    icon: Mic,
    title: "Talk, don't type",
    desc: "Speak your story aloud and Pro AI Deck transcribes, structures and lays out slides in real time. No keyboard required.",
  },
  {
    icon: Layers,
    title: "Multimodal context",
    desc: "Drop a PDF, paste a link, or show a chart — voice, text and visuals are fused into one coherent narrative.",
  },
  {
    icon: Sparkles,
    title: "Self-designing slides",
    desc: "Ambient AI picks type scale, palette and balance for every slide, so each frame looks studio-made.",
  },
  {
    icon: Languages,
    title: "Hands-free in 40+ languages",
    desc: "Present, edit and translate without touching the deck — built on the Web Speech API with graceful fallback.",
  },
  {
    icon: ImagePlus,
    title: "Generate as you speak",
    desc: "Say 'add a diagram of our funnel' and a vector illustration appears, on brand and editable.",
  },
  {
    icon: Presentation,
    title: "Speaker copilot",
    desc: "A calm voice prompts your next point, watches the clock, and answers audience questions live.",
  },
]

export type Step = {
  no: string
  title: string
  desc: string
  cue: string
}

export const steps: Step[] = [
  {
    no: "01",
    title: "Press to talk",
    desc: "Tap the orb. The listening pulse confirms Pro AI Deck is hearing you.",
    cue: "“Make a 7-slide pitch for an EV charging startup.”",
  },
  {
    no: "02",
    title: "Watch it think",
    desc: "A soft processing wave shows the model fusing your words with any files you shared.",
    cue: "Structuring 7 slides · matching brand · sourcing visuals",
  },
  {
    no: "03",
    title: "Speak to refine",
    desc: "Say what to change. The deck updates live while the assistant narrates each move.",
    cue: "“Make slide 3 bolder and add our traction numbers.”",
  },
  {
    no: "04",
    title: "Present hands-free",
    desc: "Drive the whole talk with your voice. The copilot keeps you on time and on message.",
    cue: "“Next slide.” · “How are we doing on time?”",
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
}

export const plans: Plan[] = [
  {
    name: "Solo",
    price: "$0",
    cadence: "forever",
    blurb: "For first decks and quiet experiments.",
    features: [
      "3 voice decks / month",
      "Up to 12 slides each",
      "Web Speech transcription",
      "Core ambient themes",
    ],
    cta: "Start talking",
  },
  {
    name: "Studio",
    price: "$24",
    cadence: "per month",
    blurb: "For founders and teams who pitch for a living.",
    features: [
      "Unlimited voice decks",
      "Multimodal file fusion",
      "Generative diagrams & images",
      "Live speaker copilot",
      "40+ languages",
    ],
    cta: "Go hands-free",
    featured: true,
  },
  {
    name: "Stage",
    price: "Let's talk",
    cadence: "custom",
    blurb: "For agencies and enterprises on the big screen.",
    features: [
      "Everything in Studio",
      "Brand voice & guardrails",
      "SSO & audit logs",
      "Offline on-device mode",
      "Priority human support",
    ],
    cta: "Book a demo",
  },
]

export type Faq = { q: string; a: string }

export const faqs: Faq[] = [
  {
    q: "Do I really build the whole deck by voice?",
    a: "Yes. From the first prompt to the final polish, you can stay completely hands-free. A full visible UI is always there too — every voice command has an equivalent button, so you are never locked out.",
  },
  {
    q: "What does 'multimodal' mean here?",
    a: "Pro AI Deck listens to your voice, reads any documents or links you share, and looks at images or charts you drop in. It fuses all of it into one narrative instead of treating them as separate inputs.",
  },
  {
    q: "Which speech engine do you use?",
    a: "We use the on-device Web Speech API where available for instant, private transcription, and fall back to a clear typed input when a browser or environment can't offer voice.",
  },
  {
    q: "Is it accessible?",
    a: "Accessibility is the whole point of a voice-first product. Large touch targets, visible focus rings, captions for the assistant's speech, full keyboard control and reduced-motion support are all built in.",
  },
  {
    q: "Can I present without internet?",
    a: "Stage plans include an on-device mode that runs transcription and slide control locally, so a dropped connection never interrupts your talk.",
  },
]

export type WaveSample = number[]

export const heroWave: WaveSample = [
  18, 34, 52, 30, 46, 70, 40, 24, 58, 80, 44, 30, 62, 90, 50, 28, 48, 72, 38,
  22, 54, 84, 46, 26, 60, 76, 36, 20, 50, 64,
]
