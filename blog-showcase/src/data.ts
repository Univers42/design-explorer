export type BlogPost = {
  id: string
  type: "featured" | "standard"
  badge: string
  title: string
  description?: string
  author?: string
  category: string
  categoryColor: string
  video: string
}

// Stable CloudFront sources from the spec. Streamed same-origin-style with a
// breathing organic-gradient fallback that only hides once the clip is playing.
export const FEATURED: BlogPost = {
  id: "full-frame-vs-crop",
  type: "featured",
  badge: "Must Read",
  title: "Full-Frame vs. Crop Sensor: Which for Photography?",
  description:
    "An honest look at the real-world differences between these camera systems to help you choose what's actually right for your photography needs.",
  author: "By August Renner ©",
  category: "Gear",
  categoryColor: "#7d1a4a",
  video:
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260507_155500_808e6fdd-761f-4acd-b3be-cb7e6e700def.mp4",
}

export const POSTS: BlogPost[] = [
  {
    id: "natural-light",
    type: "standard",
    badge: "Field Notes",
    title: "Finding Natural Light in Unexpected Places",
    category: "Lighting",
    categoryColor: "#2c4c34",
    video:
      "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260506_030111_a9e15665-d379-4a7f-8116-695bbe452ad1.mp4",
  },
  {
    id: "editing-style",
    type: "standard",
    badge: "Process",
    title: "My Approach to Editing: Creating a Consistent Photography Style",
    category: "Editing",
    categoryColor: "#a63e2d",
    video:
      "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260508_064122_c4750c0e-7476-4b44-94a2-a85a65c63bf2.mp4",
  },
  {
    id: "pricing",
    type: "standard",
    badge: "Business",
    title: "Pricing Your Photography: Strategies That Work",
    category: "Business",
    categoryColor: "#1a2b8c",
    video:
      "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260507_154232_f8809bd2-a6c3-4a38-908d-2005e5b3cb3e.mp4",
  },
]

export const TOPICS = [
  { name: "Gear", count: 18, color: "#7d1a4a" },
  { name: "Lighting", count: 24, color: "#2c4c34" },
  { name: "Editing", count: 31, color: "#a63e2d" },
  { name: "Business", count: 12, color: "#1a2b8c" },
  { name: "Travel", count: 27, color: "#0e7490" },
  { name: "Portraits", count: 19, color: "#6d28d9" },
]
