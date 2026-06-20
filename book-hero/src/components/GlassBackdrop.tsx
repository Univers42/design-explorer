/**
 * The vibrant "sky" that every glass pane blurs. Three slow-drifting colour
 * blobs plus a faint frosted noise/grid so the backdrop-filter has something
 * rich to refract. Pointer-events off; sits behind all content.
 */
export function GlassBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="bh-blob bh-blob-violet -left-32 top-[-10%] h-[34rem] w-[34rem]" />
      <div className="bh-blob bh-blob-coral right-[-12%] top-[18%] h-[30rem] w-[30rem]" />
      <div className="bh-blob bh-blob-teal bottom-[-12%] left-[22%] h-[32rem] w-[32rem]" />
      {/* faint fine grid that the glass softens */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(124,58,237,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(124,58,237,0.6) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />
    </div>
  )
}
