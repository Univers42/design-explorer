export const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
] as const

export const MARQUEE_WORDS = [
  "KINETIC TYPE",
  "MOTION BRANDING",
  "TITLE DESIGN",
  "FILM GRAPHICS",
  "TYPE THAT MOVES",
  "SOUND-REACTIVE",
  "EDITORIAL MOTION",
]

export const SERVICES = [
  {
    no: "01",
    title: "Kinetic Identity",
    desc: "Brand systems where the logotype is alive — responsive, sound-reactive, and built to move across every screen.",
    tags: ["Type systems", "Motion guidelines", "Sound design"],
  },
  {
    no: "02",
    title: "Title Sequences",
    desc: "Film-grade opening titles and broadcast packages. We storyboard, animate, and grade frame by frame.",
    tags: ["Storyboard", "Animation", "Color grade"],
  },
  {
    no: "03",
    title: "Campaign Films",
    desc: "Launch films and social cutdowns engineered around a single, unforgettable typographic moment.",
    tags: ["Direction", "Edit", "Delivery"],
  },
  {
    no: "04",
    title: "Web Experiences",
    desc: "Scroll-driven sites where copy types itself, headlines split and reassemble, and every section earns a scroll.",
    tags: ["WebGL", "GSAP", "Performance"],
  },
]

export const PROCESS = [
  { step: "001", title: "Listen", body: "We read the brief out loud. The words you use become the raw material for the motion." },
  { step: "002", title: "Sketch", body: "Typographic studies in motion — dozens of 4-second loops until one refuses to be ignored." },
  { step: "003", title: "Score", body: "Type and sound are designed together. Letters land on the beat, not after it." },
  { step: "004", title: "Ship", body: "Master files, web embeds, and a living motion system your team can extend." },
]

export const WORK = [
  { client: "ÆON Records", kind: "Title sequence", year: "2026", hue: "var(--color-accent)" },
  { client: "Halcyon Coffee", kind: "Kinetic identity", year: "2025", hue: "var(--color-accent-2)" },
  { client: "Nova Athletics", kind: "Campaign film", year: "2025", hue: "var(--color-accent-3)" },
  { client: "Meridian Type", kind: "Web experience", year: "2026", hue: "var(--color-accent)" },
]

export const STATS = [
  { v: "240+", k: "Loops shipped" },
  { v: "18", k: "Awards" },
  { v: "11", k: "Studio crew" },
  { v: "∞", k: "Frames graded" },
]

export const PRICING = [
  {
    name: "Loop",
    price: "$4.5k",
    cadence: "/ one-off",
    tagline: "A single kinetic moment, perfected.",
    features: ["One hero loop (≤8s)", "2 directions, 1 revision", "4K + social crops", "5-day turnaround"],
    accent: false,
  },
  {
    name: "System",
    price: "$18k",
    cadence: "/ project",
    tagline: "A full kinetic identity that scales.",
    features: ["Kinetic logotype + 6 loops", "Motion + sound guidelines", "Web + broadcast masters", "Living source files", "Priority studio time"],
    accent: true,
  },
  {
    name: "Studio",
    price: "Let's talk",
    cadence: "/ retainer",
    tagline: "We become your motion department.",
    features: ["Dedicated crew", "Monthly film + cutdowns", "Always-on revisions", "Quarterly type R&D"],
    accent: false,
  },
]

export const FAQ = [
  { q: "What exactly is kinetic typography?", a: "Type as the lead character. Instead of decorating a layout, the words move, split, morph and reassemble — carrying the story themselves. It's the core of everything we make." },
  { q: "Do you work with existing brands?", a: "Often. We can extend your current wordmark into motion, or rebuild the type system from the baseline up. Either way you leave with a living, documented kit." },
  { q: "What do we get at delivery?", a: "Master renders (4K + social ratios), web-ready embeds, a motion + sound spec, and the editable source so your team can keep the system alive." },
  { q: "How fast can you move?", a: "A single Loop ships in five working days. Full Systems run four to six weeks depending on scope and rounds." },
  { q: "Can the type react to sound?", a: "Yes — sound-reactive type is a studio specialty. We can drive scale, weight and color from an audio track or live input." },
]
