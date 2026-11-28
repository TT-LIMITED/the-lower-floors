import { faq } from "@/lib/data"
import { SectionHeading } from "@/components/section-heading"

export function FaqSection() {
  return (
    <section id="faq" className="scroll-mt-20 border-t border-border bg-surface/30">
      <div className="mx-auto max-w-3xl px-4 py-20">
        <SectionHeading eyebrow="Вопросы" title="FAQ" />
        <div className="flex flex-col gap-3">
          {faq.map((item) => (
            <details key={item.q} className="group rounded-lg border border-border bg-background p-5 open:border-gold">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-semibold uppercase">
                {item.q}
                <span aria-hidden="true" className="text-gold transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 leading-relaxed text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
