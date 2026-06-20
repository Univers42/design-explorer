import {
  Sun,
  Wind,
  BatteryCharging,
  PlugZap,
  Leaf,
  LineChart,
  type LucideIcon,
} from "lucide-react"

export type Feature = {
  icon: LucideIcon
  title: string
  body: string
}

export const features: Feature[] = [
  {
    icon: Sun,
    title: "Photovoltaic arrays",
    body: "High-yield monocrystalline panels tuned for your roof pitch, shade and latitude — engineered on-site, not estimated.",
  },
  {
    icon: PlugZap,
    title: "EV charging network",
    body: "Level 2 and DC fast chargers, load-balanced to your supply so the car fills while the kettle still boils.",
  },
  {
    icon: BatteryCharging,
    title: "Home & grid storage",
    body: "Warm, weather-proof battery cabinets that hold the afternoon sun for the evening — and sell the surplus back.",
  },
  {
    icon: Wind,
    title: "Small-wind systems",
    body: "Quiet vertical-axis turbines for exposed sites, captured and serviced by the same crew that builds your array.",
  },
  {
    icon: LineChart,
    title: "Live energy intelligence",
    body: "One calm dashboard for generation, draw and savings — no jargon, just the shape of your own clean power.",
  },
  {
    icon: Leaf,
    title: "Lifetime servicing",
    body: "Seasonal checks, firmware and panel cleaning handled for you, so the system keeps its first-day yield for decades.",
  },
]

export type Step = { n: string; title: string; body: string }

export const steps: Step[] = [
  {
    n: "01",
    title: "Survey the land",
    body: "We map sun-paths, draw, roof health and EV usage in a single visit — a true reading of your site, by hand.",
  },
  {
    n: "02",
    title: "Distil the design",
    body: "An array, storage and charging layout shaped to your home and budget, modelled before a single panel is mounted.",
  },
  {
    n: "03",
    title: "Build & connect",
    body: "Our crew installs, commissions and registers everything with the grid — clean, certified and quiet.",
  },
  {
    n: "04",
    title: "Grow your yield",
    body: "Live monitoring and lifetime servicing keep generation high while your bills — and footprint — keep falling.",
  },
]

export type Stat = { value: string; label: string }

export const stats: Stat[] = [
  { value: "12,400+", label: "Homes powered" },
  { value: "38 GWh", label: "Clean energy / yr" },
  { value: "2,900", label: "EV chargers live" },
  { value: "26k t", label: "CO2 avoided" },
]

export type Plan = {
  name: string
  price: string
  cadence: string
  blurb: string
  features: string[]
  featured?: boolean
}

export const plans: Plan[] = [
  {
    name: "Homestead",
    price: "$0",
    cadence: "down, then bill-share",
    blurb: "A right-sized solar + storage array for a single home, on a pay-from-savings plan.",
    features: [
      "Up to 8 kW solar array",
      "10 kWh home battery",
      "1 Level-2 EV charger",
      "Live app + monthly report",
    ],
  },
  {
    name: "Commons",
    price: "$1,290",
    cadence: "/ month",
    blurb: "Solar, storage and fast charging for small businesses and shared sites.",
    features: [
      "Up to 40 kW solar array",
      "Modular 60 kWh storage",
      "2 DC fast chargers",
      "Priority lifetime servicing",
      "Surplus grid sell-back",
    ],
    featured: true,
  },
  {
    name: "Estate",
    price: "Custom",
    cadence: "bespoke quote",
    blurb: "Large-scale arrays, wind and depot charging for operations worldwide.",
    features: [
      "Utility-scale solar + wind",
      "Containerised storage",
      "Depot charging fleet",
      "Dedicated account crew",
      "Carbon reporting suite",
    ],
  },
]

export type Faq = { q: string; a: string }

export const faqs: Faq[] = [
  {
    q: "Do you really survey every site by hand?",
    a: "Yes. Every EcoVolta project starts with an in-person survey — sun-paths, roof health, electrical draw and EV usage. We design from real readings, never a satellite guess.",
  },
  {
    q: "Can I charge my EV from my own solar?",
    a: "Absolutely. Our chargers load-balance against your array and battery, so the car fills from the sun first and only sips the grid when it has to.",
  },
  {
    q: "What happens on a cloudy week?",
    a: "Your battery carries you through dull spells, and any shortfall draws seamlessly from the grid. On bright days the surplus is sold back, evening out the year.",
  },
  {
    q: "How is servicing handled?",
    a: "Every plan includes lifetime servicing: seasonal panel cleaning, firmware updates and performance checks, all scheduled and carried out by our own crew.",
  },
  {
    q: "Is there a long contract?",
    a: "No lock-in beyond the hardware finance you choose. The Homestead plan is pay-from-savings, so the system funds itself as it generates.",
  },
]
