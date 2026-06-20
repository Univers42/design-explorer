export const HERO_TEXT = "#332023"

export const NAV_LINKS = [
  { label: "The Field", href: "#field" },
  { label: "Scents", href: "#scents" },
  { label: "Ritual", href: "#ritual" },
  { label: "Journal", href: "#journal" },
] as const

export const HERO_PRODUCT = {
  name: "Eau So Fresh",
  size: "100 ml / 3.4 oz",
  // proxied/optimised webp from the spec
  image:
    "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260511_143221_81001e13-b71c-4a90-b2d7-abf4e2ec08ff.png&w=1280&q=85",
}

export const SCENT_PRODUCT = {
  name: "Eau So Sweet",
  size: "100 ml / 3.3 oz",
  image:
    "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260511_151640_5b4a7bf8-4eb2-4a49-aa63-17a9bb642b88.png&w=1280&q=85",
  blurb:
    "A meadow at noon — white raspberries crushed underfoot, daisy petals warmed by the sun, and a soft musk that lingers like pollen on the skin.",
  notes: [
    { label: "Fruity top", ingredient: "WHITE RASPBERRIES" },
    { label: "Floral heart", ingredient: "DAISY TREE PETALS" },
    { label: "Feminine base", ingredient: "SUGAR MUSKS" },
  ],
}

export const WILD_PRODUCT = {
  name: "Eau So Extra",
  size: "100 ml / 3.3 oz",
  image:
    "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260511_151621_4fba6892-ed21-4c2e-8cb3-0bd2ec2abefa.png&w=1280&q=85",
  blurb:
    "For the days you grow a little wild. Banana blossom and chocolate daisy tangle over deep vetiver roots — earthy, unruly, alive.",
  notes: [
    { label: "Top", ingredient: "BANANA BLOSSOM ACCORD" },
    { label: "Heart", ingredient: "CHOCOLATE DAISY ACCORD" },
    { label: "Base", ingredient: "VETIVER OIL" },
  ],
}

export const RITUAL_STEPS = [
  {
    n: "01",
    title: "Grown wild",
    body: "Every bottle begins in an un-mowed field. We let the daisies seed themselves, the way meadows have for ten thousand summers.",
  },
  {
    n: "02",
    title: "Hand-harvested",
    body: "Petals are picked at first light, when the oils are highest and the dew still holds the night's cool on the bloom.",
  },
  {
    n: "03",
    title: "Slow-distilled",
    body: "Cold enfleurage over weeks, never heat. Nothing synthetic, nothing rushed — only what the flower was willing to give.",
  },
  {
    n: "04",
    title: "Bottled by hand",
    body: "Poured into recycled glass, sealed with a cork from sustainable groves, and wrapped in seed paper you can plant.",
  },
]

export const STATS = [
  { value: "100%", label: "Botanical origin" },
  { value: "0", label: "Synthetic musks" },
  { value: "14", label: "Wild meadows tended" },
  { value: "1", label: "Tree planted per bottle" },
]

export const FAQS = [
  {
    q: "Are these perfumes really made from real daisies?",
    a: "Yes — entirely. Each scent is distilled from daisies and companion botanicals grown in our own rewilded fields. We never use synthetic florals to fake the bloom.",
  },
  {
    q: "How long does a wild fragrance last on skin?",
    a: "Because we use natural oils rather than alcohol-heavy bases, expect a soft 4–6 hours that grows warmer with your skin, rather than a sharp synthetic projection.",
  },
  {
    q: "Is the packaging sustainable?",
    a: "Completely. Recycled glass, cork stoppers from FSC groves, soy inks, and an outer wrap of seed paper embedded with daisy seeds — plant it and grow your own.",
  },
  {
    q: "Do you ship carbon-neutral?",
    a: "We offset every order and plant one tree per bottle through our reforestation partners. Shipping is plastic-free and compostable end to end.",
  },
]
