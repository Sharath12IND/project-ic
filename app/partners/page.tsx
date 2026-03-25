import { PartnersHero } from "@/components/partners/PartnersHero"
import { PartnershipBenefits } from "@/components/partners/PartnershipBenefits"
import { SponsorshipSection } from "@/components/home/SponsorshipSection"
import { ExhibitionSection } from "@/components/partners/ExhibitionSection"
import { PartnersShowcase } from "@/components/partners/PartnersShowcase"
import { ContactSection } from "@/components/partners/ContactSection"
import { CTA } from "@/components/CTA"

export const metadata = {
  title: 'Partners & Sponsors | Innovators Conclave 2026',
  description: 'Partner with India\'s premier youth innovation summit. Explore sponsorship tiers, exhibition opportunities, and connect with 1000+ innovators at IC2026.',
}

export default function PartnersPage() {
  return (
    <main className="min-h-screen bg-surface w-full overflow-hidden">
      <PartnersHero />
      <PartnershipBenefits />
      <SponsorshipSection />
      <ExhibitionSection />
      <PartnersShowcase />
      <ContactSection />
      <CTA />
    </main>
  )
}
