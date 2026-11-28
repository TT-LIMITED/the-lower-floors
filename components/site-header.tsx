const links = [
  { href: "#stands", label: "Стенды" },
  { href: "#items", label: "Предметы" },
  { href: "#guide", label: "Гайд" },
  { href: "#faq", label: "FAQ" },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <a href="#" className="font-display text-xl font-bold uppercase tracking-wide">
          YBA <span className="text-gold">Гайд</span>
        </a>
        <nav aria-label="Основная навигация">
          <ul className="flex items-center gap-4 text-sm text-muted md:gap-6">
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
