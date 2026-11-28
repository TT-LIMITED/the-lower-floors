"use client"

import { useState } from "react"
import { stands, tiers, type Stand } from "@/lib/data"
import { SectionHeading } from "@/components/section-heading"

const filters = ["Все", "Ближний бой", "Дальний бой", "Утилита"] as const

const tierStyles: Record<string, string> = {
  S: "bg-gold text-background",
  A: "bg-violet text-foreground",
  B: "bg-foreground/80 text-background",
  C: "bg-surface text-muted border border-border",
}

export function StandTierList() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("Все")
  const visible = stands.filter((s) => filter === "Все" || s.type === filter)

  return (
    <section id="stands" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20">
      <SectionHeading
        eyebrow="Тир-лист"
        title="Лучшие стенды"
        text="Рейтинг основан на мнении сообщества для PvP и прокачки. Баланс меняется с обновлениями."
      />

      <div role="group" aria-label="Фильтр по типу" className="mb-8 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className={`rounded-full border px-4 py-2 text-sm transition-colors ${
              filter === f ? "border-gold bg-gold text-background" : "border-border text-muted hover:border-gold hover:text-foreground"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-4">
        {tiers.map((tier) => {
          const list = visible.filter((s) => s.tier === tier)
          if (list.length === 0) return null
          return (
            <div key={tier} className="flex flex-col gap-4 rounded-lg border border-border bg-surface/40 p-4 md:flex-row">
              <div
                className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-md font-display text-4xl font-bold ${tierStyles[tier]}`}
                aria-label={`Тир ${tier}`}
              >
                {tier}
              </div>
              <ul className="grid flex-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {list.map((stand) => (
                  <StandCard key={stand.name} stand={stand} />
                ))}
              </ul>
            </div>
          )
        })}
      </div>
    </section>
  )
}

function StandCard({ stand }: { stand: Stand }) {
  return (
    <li className="flex flex-col gap-2 rounded-md border border-border bg-background p-4 transition-colors hover:border-gold">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-display text-lg font-semibold uppercase leading-tight">{stand.name}</h3>
        <span className="shrink-0 rounded bg-surface px-2 py-0.5 text-xs text-muted">{stand.part}</span>
      </div>
      <p className="text-xs uppercase tracking-wide text-gold">{stand.type}</p>
      <p className="text-sm leading-relaxed text-muted">{stand.description}</p>
    </li>
  )
}
