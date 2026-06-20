import {
  Sprout,
  Dna,
  Waves,
  Sparkles,
  Leaf,
  FlaskConical,
  Moon,
  Sun,
} from "lucide-react"

export const NAV = [
  { label: "Origin", href: "#origin" },
  { label: "Biome", href: "#biome" },
  { label: "Rituals", href: "#rituals" },
  { label: "Membership", href: "#membership" },
  { label: "Lore", href: "#lore" },
]

export const FEATURES = [
  {
    icon: Dna,
    title: "Cellular Intelligence",
    body: "Each formula is grown, not blended — adaptive botanicals that read your skin's microbiome and respond like living tissue.",
    tint: "biolum",
  },
  {
    icon: Waves,
    title: "Fluid Biomimicry",
    body: "Textures that morph on contact, mimicking the way sap flows through xylem and dew beads on a leaf at dawn.",
    tint: "chloro",
  },
  {
    icon: Sprout,
    title: "Generative Growth",
    body: "Regenerative actives that multiply over 28 nights, training your barrier to repair itself the way a forest reseeds.",
    tint: "cell",
  },
  {
    icon: Sparkles,
    title: "Bioluminescent Glow",
    body: "Light-active peptides that catch and scatter photons — a quiet luminescence drawn from deep-sea organisms.",
    tint: "biolum",
  },
]

export const RITUALS = [
  {
    icon: Sun,
    phase: "Dawn",
    name: "Photosynth Serum",
    note: "Wakes the skin barrier with chlorophyll-charged light enzymes.",
    price: "$68",
  },
  {
    icon: Leaf,
    phase: "Midday",
    name: "Mycelium Veil",
    note: "A breathable mineral mesh grown from forest-floor fungi.",
    price: "$54",
    featured: true,
  },
  {
    icon: Moon,
    phase: "Dusk",
    name: "Lunar Resin Balm",
    note: "Slow-morphing resin that seals overnight regeneration.",
    price: "$82",
  },
]

export const BIOME_STATS = [
  { value: "100%", label: "Wild-grown botanicals" },
  { value: "28", label: "Night regeneration cycle" },
  { value: "0", label: "Synthetic fillers" },
  { value: "9", label: "Bioactive ecosystems" },
]

export const TIERS = [
  {
    name: "Spore",
    price: "$0",
    cadence: "to begin",
    blurb: "Taste the wild. A trial of the living ritual.",
    features: ["Dawn Photosynth sample", "Biome skin reading", "Ritual lore letters"],
    cta: "Plant a Spore",
    variant: "outline" as const,
  },
  {
    name: "Mycelium",
    price: "$96",
    cadence: "/ season",
    blurb: "The full living network — grown and renewed each season.",
    features: [
      "Full Dawn / Midday / Dusk ritual",
      "Adaptive reformulation each cycle",
      "Priority biome diagnostics",
      "Carbon-negative shipping",
    ],
    cta: "Grow with us",
    variant: "default" as const,
    featured: true,
  },
  {
    name: "Old Growth",
    price: "$240",
    cadence: "/ season",
    blurb: "For the deep-rooted. Concierge botany and rare actives.",
    features: [
      "Everything in Mycelium",
      "Rare bioluminescent reserve",
      "1:1 botanist concierge",
      "Limited mythic editions",
    ],
    cta: "Take root",
    variant: "cell" as const,
  },
]

export const FAQS = [
  {
    q: "What makes a formula 'living'?",
    a: "Our actives are cultivated, not synthesized. We grow strains of botanicals and beneficial micro-organisms that remain biologically active in the jar, adapting to temperature, light and your skin's own chemistry.",
  },
  {
    q: "Is Mythos safe for sensitive skin?",
    a: "Yes. Because we biomimic the skin's own barrier rather than overriding it, our rituals are dermatologically gentle. We always recommend the Spore trial and a patch test for the first cycle.",
  },
  {
    q: "Where are the botanicals sourced?",
    a: "From nine protected wild biomes under regenerative-harvest agreements. We never take more than the ecosystem reseeds, and every order funds rewilding of its source habitat.",
  },
  {
    q: "How does the 28-night cycle work?",
    a: "Skin renews on a roughly 28-day rhythm. Our generative actives are dosed to multiply across that arc, peaking as your barrier completes a full regeneration — then the ritual reformulates for the next season.",
  },
  {
    q: "Can I pause my membership?",
    a: "Anytime. Your biome profile is preserved, so when you return the ritual resumes exactly where your skin left off — no re-onboarding, no waste.",
  },
]

export const FLASK = FlaskConical
