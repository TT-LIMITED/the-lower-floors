import Image from "next/image"

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <Image
        src="/yba-site/images/hero.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-40"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/20" />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-6 px-4 py-24 md:py-36">
        <p className="font-display text-sm uppercase tracking-[0.3em] text-gold">Roblox • Your Bizarre Adventure</p>
        <h1 className="max-w-3xl text-balance font-display text-5xl font-bold uppercase leading-none md:text-7xl">
          Пробуди свой <span className="text-gold">стенд</span>
        </h1>
        <p className="max-w-xl text-pretty text-lg leading-relaxed text-muted">
          Тир-лист стендов, редкие предметы и пошаговый гайд для новичков — всё, что нужно,
          чтобы стать сильнейшим в YBA.
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href="#stands"
            className="rounded-md bg-gold px-5 py-3 font-display font-semibold uppercase tracking-wide text-background transition-opacity hover:opacity-90"
          >
            Тир-лист стендов
          </a>
          <a
            href="https://www.roblox.com/games/2809202155/Your-Bizarre-Adventure"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md border border-border bg-surface/60 px-5 py-3 font-display font-semibold uppercase tracking-wide transition-colors hover:border-gold"
          >
            Играть в Roblox
          </a>
        </div>
      </div>
    </section>
  )
}
