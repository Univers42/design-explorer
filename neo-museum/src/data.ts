// NEO MUSEUM — content. Natural-history archive reprogrammed as a retro-futurist
// transmission. Visuals are self-contained CSS gradients (no external URLs).

export type Chapter = {
  id: string
  index: string
  name: string
  era: string
  blurb: string
  tag: string
  // synthwave gradient stops for the self-contained "plate" visual
  grad: [string, string, string]
  accent: string
}

export const chapters: Chapter[] = [
  {
    id: "dinosaurs",
    index: "01",
    name: "Age of Dinosaurs",
    era: "MESOZOIC // 252–66 MYA",
    blurb:
      "Walk the terrarium at terminal velocity. Holographic apex predators reconstructed from the fossil record, rendered in real-time neon.",
    tag: "HOLO-EXHIBIT",
    grad: ["#ff2e97", "#8a4dff", "#070417"],
    accent: "#ff2e97",
  },
  {
    id: "fossils",
    index: "02",
    name: "Fossils of Ancient Life",
    era: "DEEP TIME // 541 MYA+",
    blurb:
      "Stone memory, decoded. Each specimen scanned to a sub-micron grid and replayed as a luminous wireframe of life that was.",
    tag: "ARCHIVE",
    grad: ["#19e3ff", "#8a4dff", "#0c0726"],
    accent: "#19e3ff",
  },
  {
    id: "reptiles",
    index: "03",
    name: "Reptiles of the Mesozoic",
    era: "TRIASSIC → CRETACEOUS",
    blurb:
      "Cold-blooded sovereigns of a hotter Earth. Synth-rendered scales, motion-captured gaits, ambient roar synthesized on-site.",
    tag: "FEATURE TRANSMISSION",
    grad: ["#ffb627", "#ff2e97", "#100a33"],
    accent: "#ffb627",
  },
  {
    id: "marine",
    index: "04",
    name: "Marine Fossil Gallery",
    era: "PALEO-OCEAN // ABYSSAL",
    blurb:
      "Descend below the neon tide. Ammonites and leviathans suspended in a simulated bioluminescent column you can swim through.",
    tag: "IMMERSIVE",
    grad: ["#19e3ff", "#9dff5b", "#070417"],
    accent: "#9dff5b",
  },
  {
    id: "giants",
    index: "05",
    name: "Prehistoric Giants",
    era: "CENOZOIC // ICE AGE",
    blurb:
      "Mammoths under aurora. The hall of giants, scaled 1:1 against a cobalt grid horizon so you feel exactly how small you are.",
    tag: "MAIN HALL",
    grad: ["#8a4dff", "#19e3ff", "#0c0726"],
    accent: "#8a4dff",
  },
]

export const stats = [
  { value: "5", label: "DEEP-TIME CHAPTERS" },
  { value: "4.5B", label: "YEARS ON FILE" },
  { value: "120K", label: "SPECIMENS SCANNED" },
  { value: "24/7", label: "TRANSMISSION UPLINK" },
]

export const features = [
  {
    icon: "Radio",
    title: "Live Holo-Transmission",
    body: "Every exhibit broadcasts as a real-time hologram. No glass, no rope — just a neon reconstruction you can orbit at 60fps.",
  },
  {
    icon: "Cpu",
    title: "Neural Reconstruction",
    body: "Fragmentary fossils completed by a model trained on 120,000 specimens. The past, error-corrected and lit in chrome.",
  },
  {
    icon: "Waypoints",
    title: "Grid-Horizon Wayfinding",
    body: "An on-floor synthwave grid routes you between halls. Follow the magenta line; the cyan line takes you home.",
  },
  {
    icon: "Headphones",
    title: "Synthesized Ambience",
    body: "Each era has its own analog-synth score, generated from the geology of its strata. Wear the headset, hear deep time.",
  },
  {
    icon: "ScanLine",
    title: "CRT Field Notes",
    body: "Annotate any specimen straight onto your retro HUD. Notes sync to your visitor card and print as a receipt on exit.",
  },
  {
    icon: "Sparkles",
    title: "After-Dark Sessions",
    body: "On weekends the lights drop and the neon comes up. Members-only nights with curators and a full laser fossil show.",
  },
]

export const passes = [
  {
    name: "DAY PASS",
    price: "19",
    cadence: "/ single entry",
    desc: "One uplink into deep time.",
    highlight: false,
    perks: [
      "All 5 holo-chapters",
      "Self-guided grid wayfinding",
      "Standard CRT field notes",
      "Gift-shop discount 10%",
    ],
    cta: "Reserve a slot",
    accent: "cyan",
  },
  {
    name: "MEMBER UPLINK",
    price: "9",
    cadence: "/ month",
    desc: "Unlimited transmissions, all year.",
    highlight: true,
    perks: [
      "Unlimited entry, every hall",
      "Synthesized ambience headset",
      "After-Dark neon sessions",
      "Priority neural-reconstruction lab",
      "Bring a +1 on weekends",
    ],
    cta: "Become a member",
    accent: "pink",
  },
  {
    name: "PATRON CIRCLE",
    price: "240",
    cadence: "/ year",
    desc: "For those who fund the future-past.",
    highlight: false,
    perks: [
      "Everything in Member Uplink",
      "Name etched on the grid wall",
      "Curator-led private tours",
      "Early access to new chapters",
    ],
    cta: "Join the circle",
    accent: "violet",
  },
]

export const faqs = [
  {
    q: "Is the Neo Museum a real museum or a simulation?",
    a: "Both. Every specimen is grounded in the actual fossil record; the reconstructions are rendered in real-time neon. You walk physical halls — the dinosaurs are holograms.",
  },
  {
    q: "Do I need the headset to enjoy the exhibits?",
    a: "No. The visuals stand on their own. The headset adds each era's synthesized ambient score and unlocks audio field-notes, but it's optional and included with the Member Uplink.",
  },
  {
    q: "Is it accessible for wheelchairs and sensory needs?",
    a: "Yes. The grid-horizon floor is step-free throughout. We run a low-stimulus mode every morning with scanlines, flicker and audio disabled — just ask at the uplink desk.",
  },
  {
    q: "Can I photograph the holograms?",
    a: "Absolutely — they photograph beautifully. Flash is fine; it won't wash out a hologram. Tag #NeoMuseum and you might end up on the grid wall.",
  },
  {
    q: "What are the After-Dark sessions?",
    a: "Members-only weekend nights: lights down, neon up, a live laser fossil show and curators on the floor. Slots are limited and book out fast.",
  },
]

export const navLinks = [
  { label: "CHAPTERS", href: "#chapters" },
  { label: "EXPERIENCE", href: "#experience" },
  { label: "PASSES", href: "#passes" },
  { label: "INTEL", href: "#faq" },
  { label: "UPLINK", href: "#book" },
]
