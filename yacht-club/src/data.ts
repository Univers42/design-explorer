export type View =
  | "home"
  | "fleet"
  | "membership"
  | "experiences"
  | "about"
  | "contact"

export const navItems: { label: string; view: View }[] = [
  { label: "Home", view: "home" },
  { label: "Our Fleet", view: "fleet" },
  { label: "Membership", view: "membership" },
  { label: "Experiences", view: "experiences" },
  { label: "About", view: "about" },
  { label: "Contact", view: "contact" },
]

export type YachtType = "Sailing" | "Motor" | "Catamaran"

export type Yacht = {
  id: string
  name: string
  type: YachtType
  length: string
  guests: number
  cabins: number
  crew: number
  speed: string
  year: number
  tagline: string
  summary: string
  from: string
  gradient: [string, string]
}

export const yachts: Yacht[] = [
  {
    id: "aurelia",
    name: "Aurelia",
    type: "Sailing",
    length: "38 m",
    guests: 10,
    cabins: 5,
    crew: 6,
    speed: "16 kn",
    year: 2024,
    tagline: "A thoroughbred sloop for the purist.",
    summary:
      "Carbon mast, teak decks and a silhouette drawn for the wind. Aurelia rewards those who read the sea.",
    from: "€48,000 / week",
    gradient: ["#0b2a36", "#1f6f7a"],
  },
  {
    id: "nocturne",
    name: "Nocturne",
    type: "Motor",
    length: "55 m",
    guests: 12,
    cabins: 6,
    crew: 11,
    speed: "24 kn",
    year: 2025,
    tagline: "Midnight glamour, dawn horizons.",
    summary:
      "A tri-deck motor yacht with a glass-walled saloon, spa pool and beach club that opens to the waterline.",
    from: "€132,000 / week",
    gradient: ["#10131a", "#3b4252"],
  },
  {
    id: "meridian",
    name: "Meridian",
    type: "Catamaran",
    length: "27 m",
    guests: 8,
    cabins: 4,
    crew: 4,
    speed: "18 kn",
    year: 2023,
    tagline: "Effortless space across two hulls.",
    summary:
      "Shallow draft and a vast flybridge make Meridian the perfect island-hopper for sun-soaked archipelagos.",
    from: "€36,000 / week",
    gradient: ["#0c2a2a", "#2a7d6f"],
  },
  {
    id: "sirocco",
    name: "Sirocco",
    type: "Sailing",
    length: "44 m",
    guests: 10,
    cabins: 5,
    crew: 7,
    speed: "17 kn",
    year: 2022,
    tagline: "A warm wind with a long memory.",
    summary:
      "Classic ketch lines meet a thoroughly modern interior. Built for blue-water passages and long lunches.",
    from: "€62,000 / week",
    gradient: ["#1a1410", "#7a5a32"],
  },
  {
    id: "halcyon",
    name: "Halcyon",
    type: "Motor",
    length: "42 m",
    guests: 10,
    cabins: 5,
    crew: 8,
    speed: "22 kn",
    year: 2024,
    tagline: "Calm seas, by design.",
    summary:
      "Gyro-stabilised and whisper-quiet, with a main-deck owner's suite and a fold-out sun terrace.",
    from: "€88,000 / week",
    gradient: ["#0a1c2b", "#27506e"],
  },
  {
    id: "calypso",
    name: "Calypso",
    type: "Catamaran",
    length: "30 m",
    guests: 8,
    cabins: 4,
    crew: 5,
    speed: "19 kn",
    year: 2025,
    tagline: "The song of the open water.",
    summary:
      "A performance cat with foiling-inspired hulls, solar glass and a cockpit that flows into the sea.",
    from: "€44,000 / week",
    gradient: ["#0b2230", "#1f5e6e"],
  },
]

export type Tier = {
  name: string
  tagline: string
  monthly: number
  yearly: number
  perks: string[]
  featured?: boolean
}

export const tiers: Tier[] = [
  {
    name: "Crew",
    tagline: "For the season-curious.",
    monthly: 350,
    yearly: 3500,
    perks: [
      "8 sailing days per year",
      "Access to the catamaran fleet",
      "Member regattas & socials",
      "Clubhouse & marina lounge",
    ],
  },
  {
    name: "Captain",
    tagline: "For the dedicated sailor.",
    monthly: 850,
    yearly: 8500,
    featured: true,
    perks: [
      "30 sailing days per year",
      "Full fleet access incl. motor yachts",
      "2 guest passes per voyage",
      "Priority charter booking",
      "Complimentary sailing academy",
    ],
  },
  {
    name: "Admiral",
    tagline: "For those who own the horizon.",
    monthly: 2200,
    yearly: 22000,
    perks: [
      "Unlimited sailing days",
      "Private charter concierge",
      "Owner's suite on any yacht",
      "Global reciprocal club access",
      "Dedicated captain & crew",
    ],
  },
]

export type Experience = {
  name: string
  location: string
  duration: string
  price: string
  blurb: string
  gradient: [string, string]
}

export const experiences: Experience[] = [
  {
    name: "Sunset Regatta",
    location: "Côte d'Azur",
    duration: "1 evening",
    price: "from €1,200",
    blurb:
      "Race the fleet into the golden hour, then anchor for a champagne dinner under the first stars.",
    gradient: ["#1a1208", "#8a5a1f"],
  },
  {
    name: "Island Expedition",
    location: "Cyclades, Greece",
    duration: "7 days",
    price: "from €18,500",
    blurb:
      "A curated passage through hidden coves and white-washed harbours, with a private chef aboard.",
    gradient: ["#0b2a36", "#1f6f7a"],
  },
  {
    name: "Private Charter",
    location: "Anywhere blue",
    duration: "Bespoke",
    price: "on request",
    blurb:
      "Your yacht, your route, your crew. Tell us the horizon and we will chart the rest.",
    gradient: ["#10131a", "#3b4252"],
  },
  {
    name: "Sailing Academy",
    location: "MARIS Clubhouse",
    duration: "Weekend",
    price: "from €890",
    blurb:
      "From first tack to night navigation — learn from offshore racers in a small, expert cohort.",
    gradient: ["#0c2a2a", "#2a7d6f"],
  },
]
