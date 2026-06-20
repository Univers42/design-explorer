# MARIS — Yacht Club

A full, functional luxury yacht-club site (not just a hero) — built on the spec's
advanced interactions and expanded into a working multi-view experience.

## What's interactive (everything)

- **GSAP staggered menu** — reversible open/close timeline, links stagger in, Esc to close.
- **Liquid cursor trail** — hidden SVG displacement filter + an 80-div pool driven
  imperatively (refs + rAF): spawn on >25px movement, `size = 20 + age*280`,
  `opacity = 1 - age^1.2`. Disabled on touch / reduced-motion.
- **Animated ocean background** with a dynamic, animated CSS blur (Framer Motion)
  — `blur(100px)` when the fleet view opens, `blur(0)` on home. (The spec's Vimeo
  clip is embed-restricted — "cannot be played with the current embed
  configuration" — so it's replaced with a self-contained ocean; swap in any
  embeddable `<iframe>`/`<video>` in `BackgroundVideo.tsx`.)
- **Six working views**, switched by the menu with `AnimatePresence`:
  - **Home** — spec hero ("Master the / Elements. / Embrace the / Ocean") with
    staggered Framer Motion variants.
  - **Fleet** — filterable tabs (Sailing/Motor/Catamaran) + per-yacht **detail
    dialog** → "Request Charter" routes to Contact prefilled.
  - **Membership** — monthly/yearly toggle, 3 tiers, "Apply" → Contact prefilled.
  - **Experiences** — curated cards, "Reserve" → Contact prefilled.
  - **About** — story + stats.
  - **Contact** — a real working enquiry form (validation + success state).

## Skill + MCP

- **ui-ux-pro-max skill** drove the direction: **Liquid Glass** style + premium
  dark + gold accent, slow luxe motion (AVOID: fast/cheap), legibility scrim.
- **shadcn/ui MCP** — the `dialog`, `tabs`, `button`, `input`, `textarea` and
  `label` are real shadcn/ui v4 sources pulled via the MCP, restyled to the
  luxury theme.

## Stack

React 19 · Vite 8 · TypeScript · Tailwind CSS v4 · motion (Framer Motion) · GSAP ·
Instrument Serif + Geist Variable · shadcn/ui

## Run it (Docker only)

```bash
docker compose up -d --build yacht-club    # → http://localhost:8090
```

> Demo only — not a real product. Instrument Serif loads from Google Fonts;
> Geist is self-hosted and everything else is self-contained.
