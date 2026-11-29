export function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <div className="mb-10 flex flex-col gap-3">
      <p className="font-display text-sm uppercase tracking-[0.3em] text-violet">{eyebrow}</p>
      <h2 className="font-display text-4xl font-bold uppercase md:text-5xl">{title}</h2>
      {text && <p className="max-w-2xl leading-relaxed text-muted">{text}</p>}
    </div>
  )
}
