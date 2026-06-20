# Luminex — generative video studio

A full, functional product site built from the Luminex hero spec and expanded
into a complete experience.

## Spec-accurate pieces

- **Full-screen HLS video background** via `hls.js` (native HLS on Safari), with
  a **graceful animated-gradient fallback**: the video only fades in once it's
  actually playing, so an expired/blocked stream never shows a broken element.
- **Glassmorphic navigation** header.
- **Hero content positioned bottom-left.**

> The HLS source is the Mux stream from the catalog. Its signed URL has an
> `expires` window (~1 week from build); when it lapses the aurora fallback
> shows automatically. Swap `VIDEO_HLS` in `Hero.tsx` for your own playback ID.

## Full functional site

Glass nav (anchor scroll) · Hero (HLS bg, bottom-left content) · logo strip ·
Features · Showcase (hover-play gallery) · Pricing (monthly/yearly toggle) · FAQ
(accordion) · working trial sign-up form (validation + success) · footer. Every
CTA is wired.

## Skill + MCP

- **ui-ux-pro-max** → Video-First Hero pattern + Liquid Glass style (video pink
  `#EC4899` on `#0F172A` + timeline blue), Inter.
- **shadcn/ui MCP** → `button`, `accordion`, `input`, `label` are real shadcn/ui
  sources from the MCP.

## Stack

React 19 · Vite 8 · TypeScript · Tailwind v4 · motion (Framer Motion) · hls.js ·
lucide-react · Inter

## Run (Docker only)

```bash
docker compose up -d --build luminex   # → http://localhost:8093
```

> Demo only. Inter loads from Google Fonts; the HLS stream is external (with a
> built-in fallback).
