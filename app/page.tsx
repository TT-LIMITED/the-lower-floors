import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/hero"
import { StandTierList } from "@/components/stand-tier-list"
import { ItemsSection } from "@/components/items-section"
import { GuideSection } from "@/components/guide-section"
import { FaqSection } from "@/components/faq-section"
import { SiteFooter } from "@/components/site-footer"

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <StandTierList />
        <ItemsSection />
        <GuideSection />
        <FaqSection />
      </main>
      <SiteFooter />
    </>
  )
}
