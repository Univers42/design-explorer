const WORDS = [
  "hola", "bonjour", "hallo", "ciao", "olá", "привет", "こんにちは", "안녕",
  "salam", "namaste", "yassou", "merhaba",
]

export function Marquee() {
  const row = [...WORDS, ...WORDS]
  return (
    <div className="m-stripes border-b-[4px] border-ink bg-mhotpink py-3">
      <div className="overflow-hidden bg-mhotpink">
        <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap py-1">
          {row.map((w, i) => (
            <span
              key={i}
              className="text-2xl font-black lowercase text-white [text-shadow:2px_2px_0_var(--ink)]"
            >
              {w}
              <span className="ml-8 text-myellow" aria-hidden>
                ✦
              </span>
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
