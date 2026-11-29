const links = [
  { href: "#stands", label: "Стенды" },
  { href: "#items", label: "Предметы" },
  { href: "#guide", label: "Гайд" },
  { href: "#faq", label: "FAQ" },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <a href="#" className="w-fit font-display text-xl font-bold uppercase tracking-wide">
          YBA <span className="text-gold">Гайд</span>
        </a>
        <nav aria-label="Основная навигация" className="w-full sm:w-auto">
          <ul className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted sm:gap-4 md:gap-6">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="transition-colors hover:text-gold">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
