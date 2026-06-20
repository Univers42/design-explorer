import { Parallax } from "./Parallax"

/**
 * Fixed, full-bleed deep-space backdrop made of three parallaxing star
 * layers over a radial gradient. Pure CSS — this is the cinematic stand-in
 * for the spec's hero video (its CDN URL returns 403), and it carries the
 * whole narrative as the reader scrolls through chapters.
 */
export function StarField() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 space-base"
    >
      <Parallax speed={-0.08} className="absolute inset-0">
        <div className="star-layer star-far" />
      </Parallax>
      <Parallax speed={-0.18} className="absolute inset-0">
        <div className="star-layer star-mid" />
      </Parallax>
      <Parallax speed={-0.32} className="absolute inset-0">
        <div className="star-layer star-near" />
      </Parallax>
      <div className="absolute inset-0 grain" />
    </div>
  )
}
