# rabt

**A real Linux distro that boots in your browser — run by rats.**

rabt is a premium, single-page site whose centerpiece is an actual Linux machine
that boots entirely client-side via the [v86](https://github.com/copy/v86)
WebAssembly x86 emulator. No backend, no SharedArrayBuffer, no installs — every
visitor gets their own private, isolated machine in a browser tab.

Aesthetic: retro CRT / 8-bit terminal with animated pixel-art rats scurrying
across the page.

---

## How the v86 boot works

1. The browser downloads ~8 MB of assets (see manifest below) into `/v86/`.
2. `libv86.js` is loaded as a **classic global script** in `index.html`, defining
   `window.V86`.
3. On hitting **Boot** (the hero CTA, the nav button, or the in-frame button — all
   dispatch a `rabt:boot` window event), `src/components/Terminal.tsx` constructs a
   `new V86({...})` pointing at the WASM core, the two BIOS blobs, and `linux.iso`,
   with **`disable_speaker: true`**.
4. SeaBIOS boots the CD-ROM image; a real **Buildroot Linux (kernel 2.6.34, i686)**
   comes up with a BusyBox userland and an in-RAM root filesystem.
5. The **serial console** is rendered with **xterm.js**: VM output → `term.write`,
   your keystrokes → `emulator.serial0_send`. Click the screen to focus and type.
6. Buildroot stops at a `login:` prompt, so the app **auto-logs you in as `root`**
   (no password) by watching the serial stream — you land straight at a `/root%`
   shell.

### Critical wiring details (and the bugs that were fixed)

- **`disable_speaker: true` is required.** v86 otherwise creates an AudioContext
  that the browser autoplay policy suspends, which **stalls startup** —
  `emulator-ready` never fires and the screen stays blank.
- **Serial + xterm, not the VGA `screen_container`.** v86 repaints the VGA text
  screen on `requestAnimationFrame` (fragile / blank under headless). The serial
  port streams straight off the CPU, so it's reliable and verifiable. `@xterm/xterm`
  + `@xterm/addon-fit` are bundled via npm; xterm's DOM renderer keeps it crisp.
- **Auto-login**: a rolling serial tail matches `/login:/` → sends `root\n` (and
  `/password:/` → `\n`). Without this, users hit a login they have no creds for.
- **Every Boot CTA boots.** The hero/nav buttons dispatch a `rabt:boot` event the
  Terminal listens for, so they scroll to the terminal *and* start it (previously
  they only scrolled — which read as "broken").
- Single-init guard via `useRef`; `emulator.destroy()` + `term.dispose()` on
  unmount; `reboot` uses `emulator.restart()` and resets the xterm + login state.

> Verified end-to-end (boot → auto-login → `uname -a`) with a real-wall-clock
> puppeteer/browserless run reading the live `.xterm-rows` text. Headless
> `--virtual-time-budget` screenshots do **not** exercise the emulator loop.

---

## Asset manifest (downloaded at Docker build time)

| File | Source | Version |
| --- | --- | --- |
| `/v86/libv86.js`   | `cdn.jsdelivr.net/npm/v86@0.5.373/build/libv86.js` | **0.5.373** (pinned) |
| `/v86/v86.wasm`    | `cdn.jsdelivr.net/npm/v86@0.5.373/build/v86.wasm`  | **0.5.373** (must match libv86.js) |
| `/v86/seabios.bin` | `cdn.jsdelivr.net/npm/v86/bios/seabios.bin`        | latest |
| `/v86/vgabios.bin` | `cdn.jsdelivr.net/npm/v86/bios/vgabios.bin`        | latest |
| `/v86/linux.iso`   | `raw.githubusercontent.com/copy/images/master/linux.iso` | ~5.4 MB Buildroot (kernel 2.6.34, i686) |

Vite copies `public/v86/*` verbatim to `dist/v86/*`. nginx serves `.wasm` as
`application/wasm` and long-caches the directory; wasm is **not** gzipped so
streaming compile works. No `Cross-Origin-Embedder-Policy` header is set (would
break Google Fonts; v86 runs fine without SharedArrayBuffer).

---

## Stack

- React 19 + TypeScript, Vite 8
- `v86` (WASM x86 emulator) + `@xterm/xterm` + `@xterm/addon-fit` for the live serial terminal
- Tailwind CSS v4 (`@tailwindcss/vite`)
- `motion` for entrance/scroll animations
- `radix-ui` + `class-variance-authority` + `tailwind-merge` for primitives
- `lucide-react` for icons (generic icons only — no brand icons in 1.21.0)
- Multi-stage Docker build → nginx:alpine runtime

## Design intelligence (ui-ux-pro-max skill)

- **Style:** Pixel Art + Retro-Futurism (CRT scanlines, neon glow)
- **Fonts:** "Pixel Retro" pairing — **Press Start 2P** (display) + **VT323**
  (body/terminal), loaded via Google Fonts `<link>`
- **Palette:** phosphor green `#00ff41` primary, deep black `#0a0e0a` background,
  amber `#ffb000` + magenta `#ff2e88` + cyan `#18e0ff` accents

## shadcn/ui MCP

Pulled `button`, `accordion`, and `dialog` via the shadcn MCP, adapted into
`src/components/ui/` (rewriting `@/registry/new-york-v4/ui/...` imports to
`@/components/ui/...`) and restyled to the pixel theme (chunky pixel borders,
offset box-shadows, pixel/terminal fonts).

## Pixel rats

All rats are **inline SVG pixel art** built from `<rect>` cells with
`shape-rendering="crispEdges"` (`src/components/PixelRat.tsx`) — no external sprite
images, so they can never 404. Five color skins, a sitting "portrait" variant for
the lore gallery, and a `RatRunner` wrapper that scurries them across the hero and
footer via CSS keyframes with staggered speeds/positions/directions.
`prefers-reduced-motion` parks them at rest.

## Sections

Sticky nav · Hero · Marquee · Terminal (centerpiece) · Features · How it works ·
Lore / rat gallery · FAQ · Footer.

---

## Build & run (Docker only)

```bash
docker build -t rabt:latest /home/dlesieur/Documents/design-explorer/rabt
docker run -d --restart unless-stopped -p 8272:80 --name rabt rabt:latest
```

Then open <http://127.0.0.1:8272/> and hit **Boot the rat OS**.
