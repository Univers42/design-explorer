export const REELS = ["/reel-1.mp4", "/reel-2.mp4", "/reel-3.mp4"]

export const NAV_LINKS = [
  { label: "Reel", href: "#reel" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Process", href: "#process" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
]

export type Feature = {
  title: string
  body: string
  tag: string
}

export const FEATURES: Feature[] = [
  {
    tag: "01 · GRADE",
    title: "True-black color science",
    body: "Every shot is graded for OLED panels — shadows fall to a clean #000000 so light pixels read like glass on black velvet, not a grey wash.",
  },
  {
    tag: "02 · DIRECT",
    title: "Prompt the camera",
    body: "Describe the move — dolly, crane, whip-pan — and VANTA renders cinematic motion with film-accurate depth of field in seconds.",
  },
  {
    tag: "03 · EDIT",
    title: "Timeline, not a chatbox",
    body: "Trim, retime and stitch reels on a real timeline. Frame-accurate scrubbing with zero re-export round-trips.",
  },
  {
    tag: "04 · DELIVER",
    title: "Ship reels that glow",
    body: "Export OLED-tuned H.264 / HEVC with embedded captions and HDR metadata — drop straight into a landing hero.",
  },
  {
    tag: "05 · BRAND",
    title: "Look DNA",
    body: "Lock a grade, grain and aspect ratio as a reusable look so every clip stays unmistakably yours.",
  },
  {
    tag: "06 · SCALE",
    title: "Batch the whole season",
    body: "Queue a hundred variations overnight. Wake up to a graded, captioned, OLED-ready library.",
  },
]

export type Step = {
  n: string
  title: string
  body: string
}

export const STEPS: Step[] = [
  {
    n: "01",
    title: "Brief the scene",
    body: "Type a shot list or paste a script. VANTA breaks it into directed beats.",
  },
  {
    n: "02",
    title: "Render & grade",
    body: "Pick a look, render variants, then push contrast into true black.",
  },
  {
    n: "03",
    title: "Cut on the line",
    body: "Assemble on the timeline, retime, add captions and titles.",
  },
  {
    n: "04",
    title: "Ship the reel",
    body: "Export an OLED-tuned master and embed it same-origin in minutes.",
  },
]

export type Plan = {
  name: string
  price: string
  cadence: string
  blurb: string
  features: string[]
  featured?: boolean
  cta: string
}

export const PLANS: Plan[] = [
  {
    name: "Indie",
    price: "$0",
    cadence: "/forever",
    blurb: "For solo directors testing the dark.",
    features: ["720p renders", "3 looks", "Watermarked exports", "Community grain packs"],
    cta: "Start free",
  },
  {
    name: "Studio",
    price: "$48",
    cadence: "/month",
    blurb: "The OLED-native production line.",
    features: [
      "4K HDR renders",
      "Unlimited looks & grain",
      "Timeline editor",
      "Same-origin delivery",
      "Priority queue",
    ],
    featured: true,
    cta: "Go Studio",
  },
  {
    name: "Atelier",
    price: "Let's talk",
    cadence: "",
    blurb: "For agencies shipping seasons.",
    features: ["Batch rendering", "Brand look DNA", "SSO & roles", "Dedicated GPU lane", "Solutions engineer"],
    cta: "Contact sales",
  },
]

export type Faq = { q: string; a: string }

export const FAQS: Faq[] = [
  {
    q: "Why true #000000 black instead of dark grey?",
    a: "On OLED a pure-black pixel is switched off entirely. That gives infinite contrast, zero backlight bleed and real power savings — so VANTA grades shadows to absolute black and lets only the subject emit light.",
  },
  {
    q: "Do the hero reels stream from a third party?",
    a: "No. The cinematic reels are downloaded at build time and served same-origin from this container, so nothing breaks if an external CDN goes dark.",
  },
  {
    q: "Can I match my existing brand grade?",
    a: "Yes. Save a Look — grade curve, grain, halation and aspect — and apply it to every render so the whole library stays consistent.",
  },
  {
    q: "Is the interface accessible in low light?",
    a: "It targets WCAG AAA contrast (7:1+) with visible focus rings and respects prefers-reduced-motion. Glow is kept minimal so text stays crisp, never bloomed.",
  },
  {
    q: "What do I export?",
    a: "OLED-tuned H.264 or HEVC with embedded captions and HDR metadata, ready to drop straight into a landing hero or social cut.",
  },
]

export const STATS = [
  { value: "0,0,0", label: "True black point" },
  { value: "7:1", label: "Min contrast ratio" },
  { value: "<40s", label: "Avg render time" },
  { value: "4K HDR", label: "Master output" },
]

export const MARQUEE = [
  "DOLBY VISION",
  "TRUE BLACK",
  "OLED NATIVE",
  "FRAME ACCURATE",
  "HDR10+",
  "FILM GRAIN",
  "60 FPS",
  "SAME-ORIGIN",
]
