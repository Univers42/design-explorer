/**
 * Global analog atmosphere: crawling film grain + two soft light leaks.
 * Fixed, pointer-events-none, sits above everything for the developed-film feel.
 */
export function FilmAtmosphere() {
  return (
    <>
      <div className="leak leak-1" aria-hidden />
      <div className="leak leak-2" aria-hidden />
      <div className="grain-overlay" aria-hidden />
    </>
  )
}
