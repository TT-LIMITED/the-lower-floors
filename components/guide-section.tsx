import { steps } from "@/lib/data"
import { SectionHeading } from "@/components/section-heading"

export function GuideSection() {
  return (
    <section id="guide" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20">
      <SectionHeading eyebrow="Для новичков" title="С чего начать" />
      <ol className="grid gap-4 md:grid-cols-5">
        {steps.map((step, i) => (
          <li key={step.title} className="flex flex-col gap-3 border-t-2 border-gold pt-4">
            <span className="font-display text-5xl font-bold text-violet">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="font-display text-lg font-semibold uppercase">{step.title}</h3>
            <p className="text-sm leading-relaxed text-muted">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
