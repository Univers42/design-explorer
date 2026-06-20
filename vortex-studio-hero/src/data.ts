export const SHOWCASE = [
  { src: "/showcase/space-voyage.gif", title: "Space Voyage", tag: "Immersive WebGL" },
  { src: "/showcase/portfolio-cosmic.gif", title: "Cosmic Portfolio", tag: "Brand · Motion" },
  { src: "/showcase/velorah.gif", title: "Velorah", tag: "Product · 3D" },
  { src: "/showcase/asme.gif", title: "ASME", tag: "Spatial UI" },
  { src: "/showcase/transform-data.gif", title: "Transform Data", tag: "Dataviz" },
  { src: "/showcase/aethera.gif", title: "Aethera", tag: "AR Concept" },
  { src: "/showcase/orbit-web3.gif", title: "Orbit Web3", tag: "Onchain · 3D" },
  { src: "/showcase/nexora.gif", title: "Nexora", tag: "AI Product" },
] as const

export const CAPABILITIES = [
  {
    icon: "Box",
    title: "Hyperreal 3D",
    body: "WebGL & Three.js scenes with physically-based lighting, real materials and 5-layer parallax depth — interfaces you can almost touch.",
  },
  {
    icon: "Sparkles",
    title: "Motion Direction",
    body: "Physics-based easing, 300–400ms cinematic transitions and tactile micro-interactions tuned shot-by-shot.",
  },
  {
    icon: "Layers",
    title: "Spatial Systems",
    body: "Skeuomorphic, depth-led design systems with realistic shadows and tokens that scale across every surface.",
  },
  {
    icon: "Cpu",
    title: "AI-Native Product",
    body: "From prompt to polished UI. We build the AI-designer workflow — generative tooling wired into a real product.",
  },
] as const

export const PROCESS = [
  { no: "01", title: "Direct", body: "We frame the vision, the story and the spatial language. One studio lead on every call." },
  { no: "02", title: "Render", body: "High-fidelity 3D comps, real materials and motion prototypes — never flat mockups." },
  { no: "03", title: "Engineer", body: "Production-grade React + WebGL, shipped fast by a veteran crew without cutting corners." },
] as const

export const STATS = [
  { value: "7yrs", label: "At Apple, by the lead" },
  { value: "1B+", label: "People reached" },
  { value: "5", label: "Parallax depth layers" },
  { value: "400ms", label: "Signature motion curve" },
] as const

export const PRICING = [
  {
    name: "Sprint",
    price: "$5,000",
    cadence: "/ month",
    blurb: "One focused track. A single immersive surface, rendered and shipped.",
    features: ["1 active workstream", "Hyperreal 3D hero", "Weekly motion reviews", "Production React handoff"],
    featured: false,
  },
  {
    name: "Studio",
    price: "$12,000",
    cadence: "/ month",
    blurb: "The full crew on your product. The way most partners work with us.",
    features: ["Up to 3 workstreams", "Full spatial design system", "WebGL engineering", "Direct line to the lead", "Async daily renders"],
    featured: true,
  },
  {
    name: "Flagship",
    price: "Let's talk",
    cadence: "",
    blurb: "An end-to-end immersive product, from concept render to launch.",
    features: ["Unlimited scope", "Dedicated 3D engineer", "Custom shaders & physics", "Launch + iteration"],
    featured: false,
  },
] as const

export const FAQ = [
  {
    q: "Who actually does the work?",
    a: "Viktor Oddy directs the creative vision on every project, backed by a deliberately small, veteran crew. You're never handed off to juniors — the studio moves fast without cutting corners.",
  },
  {
    q: "What makes the work 'hyperreal'?",
    a: "We design in depth, not flat layers. Physically-based lighting, real materials, 3–5 parallax layers and 300–400ms physics motion give every surface a tactile, almost-touchable presence.",
  },
  {
    q: "Do you build, or just design?",
    a: "Both. We ship production-grade React with WebGL / Three.js scenes wired into a real product — design and engineering under one roof.",
  },
  {
    q: "How do projects start?",
    a: "Projects start at $5,000 per month on the Sprint track. Most partners run on Studio. Start a chat and we'll scope the right depth for you.",
  },
] as const
