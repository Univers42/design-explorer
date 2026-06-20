import {
  Sparkles,
  LayoutTemplate,
  Gauge,
  Code2,
  Wand2,
  ShieldCheck,
} from "lucide-react"

export const HERO_VIDEO =
  "/hero.mp4"

export const START_HLS =
  "https://stream.mux.com/9JXDljEVWYwWu01PUkAemafDugK89o01BR6zqJ3aS9u00A.m3u8"

export const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Process", href: "#process" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
]

export const STATS = [
  { value: "120+", label: "Sites shipped" },
  { value: "11 days", label: "Avg. delivery" },
  { value: "98%", label: "Client retention" },
  { value: "4.9/5", label: "Satisfaction" },
]

export const CLIENTS = [
  "NOVA",
  "Atelier 9",
  "Helios",
  "Form&Field",
  "Lumière",
  "Northwind",
  "Verge",
  "Solène",
]

export const CAPABILITIES = [
  {
    icon: Wand2,
    title: "AI-assisted design",
    body: "Generative exploration paired with human art direction. Dozens of directions in hours, not weeks — then refined by senior designers.",
  },
  {
    icon: LayoutTemplate,
    title: "Editorial layouts",
    body: "Magazine-grade typography, considered whitespace and rhythm. Every page reads like a spread, not a template.",
  },
  {
    icon: Code2,
    title: "Production engineering",
    body: "React, Tailwind and modern motion. Hand-tuned, accessible, and shipped on infrastructure that scales.",
  },
  {
    icon: Gauge,
    title: "Performance obsessed",
    body: "Sub-second loads, Core Web Vitals in the green, and cinematic motion that never costs you a frame.",
  },
  {
    icon: Sparkles,
    title: "Liquid glass systems",
    body: "Translucent, morphing interfaces with depth and light. Design systems that feel alive on every breakpoint.",
  },
  {
    icon: ShieldCheck,
    title: "Brand stewardship",
    body: "Voice, motion and visual language codified into a system your team can run with long after launch.",
  },
]

export const PROCESS = [
  {
    step: "01",
    title: "Immersion",
    body: "We absorb your brand, audience and goals in a focused kickoff, then map the narrative your site needs to tell.",
  },
  {
    step: "02",
    title: "Direction",
    body: "AI generates breadth; our directors curate taste. You approve a single, confident creative direction in days.",
  },
  {
    step: "03",
    title: "Craft",
    body: "Design and engineering move in lockstep. Motion, glass and type are tuned pixel-by-pixel against real content.",
  },
  {
    step: "04",
    title: "Launch",
    body: "We ship to production, hand over a living design system, and stay on for a polish window after go-live.",
  },
]

export const PRICING = [
  {
    name: "Signature",
    price: "$8k",
    cadence: "per landing",
    description: "A single, unforgettable page that converts.",
    features: [
      "1 bespoke landing page",
      "AI-assisted art direction",
      "Liquid glass component kit",
      "Cinematic motion pass",
      "11-day delivery",
    ],
    featured: false,
    cta: "Start a project",
  },
  {
    name: "Editorial",
    price: "$24k",
    cadence: "per site",
    description: "A full multi-page experience, end to end.",
    features: [
      "Up to 8 designed pages",
      "Custom design system",
      "Headless CMS integration",
      "Motion + interaction suite",
      "Performance & a11y audit",
      "30-day post-launch polish",
    ],
    featured: true,
    cta: "Book a call",
  },
  {
    name: "Partner",
    price: "Custom",
    cadence: "monthly retainer",
    description: "An embedded design partner for ongoing work.",
    features: [
      "Dedicated design + eng pod",
      "Continuous experimentation",
      "Quarterly brand refreshes",
      "Priority turnaround",
      "Strategic roadmap support",
    ],
    featured: false,
    cta: "Talk to us",
  },
]

export const FAQS = [
  {
    q: "How can you ship a premium site in days, not months?",
    a: "AI handles the breadth — generating layout, copy and visual directions in hours. Our senior designers and engineers handle the depth, curating and crafting the result. You skip the slow parts without losing the taste.",
  },
  {
    q: "Do I own the design and code?",
    a: "Completely. You receive the full source, a documented design system, and the right to use everything however you wish. No lock-in, no licensing games.",
  },
  {
    q: "Will the heavy glass and video effects hurt performance?",
    a: "No. We treat performance as a design constraint, not an afterthought. Effects are GPU-friendly, media is optimized and lazy-loaded, and we ship with Core Web Vitals in the green.",
  },
  {
    q: "Is the work accessible?",
    a: "Yes. Every build ships with semantic markup, keyboard navigation, visible focus states, sufficient contrast, and reduced-motion fallbacks for users who prefer them.",
  },
  {
    q: "What if I only need a single landing page?",
    a: "That's our Signature engagement — one bespoke, conversion-focused page delivered in about eleven days. You can always grow into a full site later.",
  },
]
