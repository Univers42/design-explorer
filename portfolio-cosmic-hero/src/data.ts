import type { LucideIcon } from "lucide-react"
import {
  Orbit,
  Boxes,
  Type,
  Cpu,
  Telescope,
  Hammer,
} from "lucide-react"

export const HLS_SRC =
  "https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8"

export const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "FAQ", href: "#faq" },
] as const

export const MARQUEE_WORDS = [
  "BRUTAL",
  "INTERSTELLAR",
  "OVERSIZED",
  "RAW",
  "KINETIC",
  "NO MERCY",
  "COSMIC",
  "HARD EDGES",
] as const

export type Service = {
  icon: LucideIcon
  no: string
  title: string
  body: string
  tag: string
}

export const SERVICES: Service[] = [
  {
    icon: Orbit,
    no: "01",
    title: "Brand Systems",
    body: "Loud, uncompromising identities. Oversized type, raw grids, color that does not apologize.",
    tag: "IDENTITY",
  },
  {
    icon: Boxes,
    no: "02",
    title: "Product UI",
    body: "Interfaces with structure you can feel. Hard borders, honest hierarchy, zero decoration debt.",
    tag: "PRODUCT",
  },
  {
    icon: Type,
    no: "03",
    title: "Type & Motion",
    body: "Kinetic typography, marquees that march, and display systems built to dominate the fold.",
    tag: "MOTION",
  },
  {
    icon: Cpu,
    no: "04",
    title: "Design Eng.",
    body: "I ship the thing. React + Tailwind, pixel-true builds, no handoff gap between idea and live.",
    tag: "BUILD",
  },
  {
    icon: Telescope,
    no: "05",
    title: "Art Direction",
    body: "Campaigns and launches with a point of view. Strong concept first, polish only where it earns its place.",
    tag: "DIRECTION",
  },
  {
    icon: Hammer,
    no: "06",
    title: "Design Sprints",
    body: "Five days, one brutal answer. From a fuzzy brief to a clickable, opinionated prototype.",
    tag: "SPRINT",
  },
]

export type Project = {
  no: string
  title: string
  client: string
  year: string
  cat: string
  color: "red" | "blue" | "yellow" | "magenta"
}

export const PROJECTS: Project[] = [
  {
    no: "001",
    title: "VOYAGER OS",
    client: "Helio Labs",
    year: "2025",
    cat: "Product UI / Design Eng.",
    color: "blue",
  },
  {
    no: "002",
    title: "NEBULA TYPE",
    client: "Meridian Foundry",
    year: "2025",
    cat: "Type System / Branding",
    color: "red",
  },
  {
    no: "003",
    title: "ORBITAL DROP",
    client: "Comet Apparel",
    year: "2024",
    cat: "E-commerce / Art Direction",
    color: "yellow",
  },
  {
    no: "004",
    title: "DARK MATTER",
    client: "Quark Audio",
    year: "2024",
    cat: "Brand System / Motion",
    color: "magenta",
  },
]

export type Step = {
  no: string
  title: string
  body: string
}

export const PROCESS: Step[] = [
  {
    no: "01",
    title: "Interrogate",
    body: "We tear the brief apart. What is the one thing this has to do? Everything else is noise.",
  },
  {
    no: "02",
    title: "Block Out",
    body: "Structure before surface. Grids, hierarchy, type scale — the skeleton has to stand on its own.",
  },
  {
    no: "03",
    title: "Make It Loud",
    body: "Color, scale, motion. We push past tasteful into memorable, then pull back only if it breaks.",
  },
  {
    no: "04",
    title: "Ship Raw",
    body: "Built, tested, deployed. Real code, real performance — handed over or pushed live by me.",
  },
]

export type Faq = {
  q: string
  a: string
}

export const FAQS: Faq[] = [
  {
    q: "Is brutalism just ugly on purpose?",
    a: "No. Brutalism is honest. It strips the decoration so structure, type and color do the talking. Done right it is more readable, faster and far more memorable than another soft gradient card.",
  },
  {
    q: "Do you only do the loud stuff?",
    a: "The personality dials up or down to fit the audience. The discipline underneath — clear hierarchy, real grids, ruthless edits — applies whether the result whispers or screams.",
  },
  {
    q: "What is your stack?",
    a: "React 19, Vite, Tailwind v4 and TypeScript for the web. Motion for animation. I design and build in the same place, so what you approve is what ships.",
  },
  {
    q: "How fast can you start?",
    a: "Sprints can kick off within a week. Larger engagements book 2–4 weeks out. Send the brief below and you'll hear back within one working day.",
  },
]

export const STATS = [
  { value: "120+", label: "Projects shipped" },
  { value: "11", label: "Years in orbit" },
  { value: "38", label: "Awards & features" },
  { value: "100%", label: "Built, not just drawn" },
] as const
