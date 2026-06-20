type Props = {
  index: string
  title: string
}

export function SectionLabel({ index, title }: Props) {
  return (
    <div className="mb-3 flex items-center gap-3 font-mono text-[11px] tracking-[0.28em] text-hud uppercase">
      <span className="grid h-5 place-items-center border border-hud/40 px-2 text-hud/80">
        {index}
      </span>
      <span className="hud-divider w-10" />
      <span className="glow-text-soft">{title}</span>
    </div>
  )
}
