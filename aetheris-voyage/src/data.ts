import {
  Camera,
  Compass,
  Film,
  MapPin,
  Mountain,
  Sailboat,
  Sun,
  Waves,
} from "lucide-react"

export const NAV_LINKS = [
  { label: "Journeys", href: "#journeys" },
  { label: "The Process", href: "#process" },
  { label: "Editions", href: "#editions" },
  { label: "Field Notes", href: "#faq" },
] as const

export const PARTNERS = [
  "KODACHROME RAIL",
  "SUPER-8 SAILING CO.",
  "POLAROID PASSAGE",
  "GRAIN & GOLD HOTELS",
  "ANALOG AIRWAYS",
  "CASSETTE COAST",
] as const

export const JOURNEYS = [
  {
    id: "amalfi",
    roll: "ROLL 01",
    title: "The Sun-Bleached Coast",
    place: "Amalfi · Italy",
    blurb:
      "Lemon groves and chalk-white villages, shot on warm Ektachrome. Slow ferries, long lunches, no return ticket.",
    days: "9 days",
    tilt: "-2.5deg",
    grad: "linear-gradient(155deg,#e8b4b8 0%,#d4a574 45%,#4a7b7c 110%)",
    icon: Sun,
  },
  {
    id: "hokkaido",
    roll: "ROLL 02",
    title: "Northern Silver Country",
    place: "Hokkaido · Japan",
    blurb:
      "Misted forests and steaming onsen, developed cool and grainy. A roll of quiet, exposed across snowfields.",
    days: "11 days",
    tilt: "2deg",
    grad: "linear-gradient(155deg,#4a7b7c 0%,#335a5b 55%,#2c2012 120%)",
    icon: Mountain,
  },
  {
    id: "tangier",
    roll: "ROLL 03",
    title: "Faded Medina Light",
    place: "Tangier · Morocco",
    blurb:
      "Ochre walls and indigo doors under a sepia haze. Mint tea, the call to prayer, and a camera you never lower.",
    days: "8 days",
    tilt: "-1.5deg",
    grad: "linear-gradient(155deg,#d4a574 0%,#b25a3a 60%,#2c2012 120%)",
    icon: Compass,
  },
  {
    id: "patagonia",
    roll: "ROLL 04",
    title: "End-of-the-World Wide-Angle",
    place: "Patagonia · Chile",
    blurb:
      "Glacier blues and wind-bent grasses, light-leaked at golden hour. The last frame before the road runs out.",
    days: "13 days",
    tilt: "1.8deg",
    grad: "linear-gradient(155deg,#4a7b7c 0%,#e8b4b8 70%,#d4a574 120%)",
    icon: Waves,
  },
] as const

export const PROCESS = [
  {
    step: "01",
    icon: Compass,
    title: "Load the roll",
    body: "Tell us the feeling you're chasing. We frame a route — never a checklist — built around light, slowness and one good camera.",
  },
  {
    step: "02",
    icon: MapPin,
    title: "Expose every frame",
    body: "Travel unhurried with a local fixer-photographer. Hidden coves, family kitchens, the hours other tours skip past.",
  },
  {
    step: "03",
    icon: Film,
    title: "Develop the memory",
    body: "Come home to a hand-bound photo edition of your journey — scanned grain, light leaks and all, printed on warm cotton paper.",
  },
] as const

export const EDITIONS = [
  {
    name: "Day-Tripper",
    price: "$1,480",
    cadence: "per traveller",
    note: "A single roll",
    features: [
      "3-day curated micro-voyage",
      "Local fixer-photographer",
      "36-frame digital scan set",
      "Pocket field-notes zine",
    ],
    icon: Camera,
    featured: false,
  },
  {
    name: "Full Roll",
    price: "$4,950",
    cadence: "per traveller",
    note: "Most developed",
    features: [
      "9–13 day signature journey",
      "Private fixer & darkroom session",
      "Hand-bound cotton photo edition",
      "Analog camera loaner & 5 rolls",
      "All ferries, stays & long lunches",
    ],
    icon: Film,
    featured: true,
  },
  {
    name: "The Archive",
    price: "$12,000",
    cadence: "per party",
    note: "Box set",
    features: [
      "Three linked voyages, one year",
      "Dedicated route director",
      "Framed gallery prints & film transfer",
      "Private screening of your travel reel",
    ],
    icon: Sailboat,
    featured: false,
  },
] as const

export const FAQS = [
  {
    q: "Do I actually have to shoot film?",
    a: "Not at all. Every journey ships with a loaner analog camera and your fixer-photographer, but plenty of travellers shoot phone-only — we still develop your trip into a printed edition either way.",
  },
  {
    q: "How small are the groups?",
    a: "Voyages cap at six travellers, and most run as private departures of two to four. We want kitchens that fit everyone and ferries that don't feel like queues.",
  },
  {
    q: "What's the 'photo edition' I keep hearing about?",
    a: "After you return, our darkroom scans and grades your frames — grain, light leaks and all — then hand-binds them into a cotton-paper book stamped with your route and dates.",
  },
  {
    q: "Can you build a route that isn't listed?",
    a: "Always. The four rolls are starting points. Tell us a feeling, a season or a single photograph, and we'll expose a route around it.",
  },
] as const
