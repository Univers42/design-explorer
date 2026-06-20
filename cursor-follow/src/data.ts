import {
  MousePointer2,
  Film,
  Layers,
  Gauge,
  Move3d,
  Code2,
} from "lucide-react"

export const NAV_LINKS = [
  { label: "Engine", href: "#engine" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Numbers", href: "#numbers" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
]

export const TICKER = [
  "POINTER-DRIVEN MOTION",
  "60FPS SEEK-CHAINING",
  "ZERO RE-RENDERS",
  "FRAME-ACCURATE SCRUB",
  "SSR-SAFE",
  "1.9KB GZIPPED",
  "TYPED HOOKS",
  "REDUCED-MOTION AWARE",
]

export const CAPABILITIES = [
  {
    no: "01",
    icon: Film,
    title: "Video Scrub",
    body: "Bind the cursor's horizontal travel to a video timeline. Seek-chaining keeps every frame in sync without dropping a beat.",
  },
  {
    no: "02",
    icon: Move3d,
    title: "Parallax Layers",
    body: "Map pointer distance to translate, rotate or scale across stacked planes. Mathematical easing, never jittery.",
  },
  {
    no: "03",
    icon: MousePointer2,
    title: "Magnetic Targets",
    body: "Elements ease toward the cursor inside a defined radius. Tunable stiffness, perfectly framed by the grid.",
  },
  {
    no: "04",
    icon: Gauge,
    title: "Velocity Read-out",
    body: "Read normalized position, delta and speed each frame. Drive any numeric property you can name.",
  },
  {
    no: "05",
    icon: Layers,
    title: "Composable Binds",
    body: "Stack effects on one pointer source. They share a single rAF loop, so cost stays flat as you add more.",
  },
  {
    no: "06",
    icon: Code2,
    title: "One Typed Hook",
    body: "useCursorFollow() returns refs and live values. Strict TypeScript, no providers, no context gymnastics.",
  },
]

export const STATS = [
  { value: "1.9", unit: "KB", label: "Gzipped core" },
  { value: "60", unit: "FPS", label: "Locked seek loop" },
  { value: "0", unit: "RE-RENDERS", label: "Per frame" },
  { value: "12", unit: "COL", label: "Reference grid" },
]

export const PLANS = [
  {
    name: "Open",
    price: "0",
    period: "forever",
    note: "MIT core",
    features: [
      "useCursorFollow hook",
      "Video scrub module",
      "Parallax + magnetic",
      "Community support",
    ],
    cta: "Install via npm",
    featured: false,
  },
  {
    name: "Studio",
    price: "29",
    period: "/ month",
    note: "Per seat",
    features: [
      "Everything in Open",
      "Timeline scrub editor",
      "Easing presets library",
      "Priority email support",
      "Private Discord",
    ],
    cta: "Start a trial",
    featured: true,
  },
  {
    name: "Atelier",
    price: "Custom",
    period: "annual",
    note: "Teams & agencies",
    features: [
      "Everything in Studio",
      "On-prem build",
      "Design-system audit",
      "Dedicated engineer",
      "SLA + invoicing",
    ],
    cta: "Talk to us",
    featured: false,
  },
]

export const FAQS = [
  {
    q: "How does cursor-driven video scrubbing stay in sync?",
    a: "We accumulate the mouse delta into a target time, then chain native seek events: when one seek resolves we check whether the target has drifted and, if so, seek again. The browser only processes one seek at a time, so chaining is the reliable way to stay frame-accurate.",
  },
  {
    q: "Will it run smoothly on lower-powered devices?",
    a: "All binds share a single requestAnimationFrame loop and write through refs, so there are zero React re-renders per frame. On constrained hardware you can lower sensitivity or cap the seek rate without changing your markup.",
  },
  {
    q: "Does it respect reduced-motion preferences?",
    a: "Yes. When prefers-reduced-motion is set, scrubbing and parallax fall back to a static first frame and gentle opacity. Accessibility is treated as a first-class constraint, not an afterthought.",
  },
  {
    q: "Is it safe for server-side rendering?",
    a: "The hook guards every window and document reference and only attaches listeners after mount. It renders inert markup on the server and hydrates cleanly on the client.",
  },
  {
    q: "What does the layout system have to do with motion?",
    a: "Cursor Follow ships with a 12-column reference grid and an 8px modular scale so your motion lands on the same mathematical rhythm as your type and layout. Order in, order out.",
  },
]
