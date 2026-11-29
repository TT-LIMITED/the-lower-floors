import { items } from "@/lib/data"
import { SectionHeading } from "@/components/section-heading"

const rarityStyles: Record<string, string> = {
  "Обычный": "text-muted border-border",
  "Редкий": "text-violet border-violet/50",
  "Легендарный": "text-gold border-gold/50",
}

export function ItemsSection() {
  return (
    <section id="items" className="scroll-mt-20 border-y border-border bg-surface/30">
      <div className="mx-auto max-w-6xl px-4 py-20">
        <SectionHeading
          eyebrow="Инвентарь"
          title="Ключевые предметы"
          text="Предметы появляются на карте случайно. Собирай их, чтобы получать и улучшать стенды."
        />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <li key={item.name} className="flex flex-col gap-3 rounded-lg border border-border bg-background p-5">
              <span className={`w-fit rounded-full border px-3 py-0.5 text-xs ${rarityStyles[item.rarity]}`}>
                {item.rarity}
              </span>
              <h3 className="font-display text-xl font-semibold uppercase">{item.name}</h3>
              <p className="text-sm leading-relaxed text-muted">{item.use}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
