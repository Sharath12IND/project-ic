import { PitchFloorHero } from '@/components/events/pitch-floor/PitchFloorHero'
import { PitchFloorOverview } from '@/components/events/pitch-floor/PitchFloorOverview'
import { PitchFloorEligibility } from '@/components/events/pitch-floor/PitchFloorEligibility'
import { PitchFloorFormat } from '@/components/events/pitch-floor/PitchFloorFormat'
import { PitchFloorFunding } from '@/components/events/pitch-floor/PitchFloorFunding'
import { PitchFloorBenefits } from '@/components/events/pitch-floor/PitchFloorBenefits'
import { CTA } from '@/components/CTA'

export const metadata = {
  title: 'The Pitch Floor | Innovators Conclave 2026',
  description: 'A startup pitching & mentorship segment powered by Palle to Planet, supporting early-stage startups with seed funding up to ₹1.2 Crores.',
}

export default function PitchFloorPage() {
  return (
    <main className="w-full bg-black min-h-screen text-white">
      <PitchFloorHero />
      <PitchFloorOverview />
      <PitchFloorEligibility />
      <PitchFloorFormat />
      <PitchFloorFunding />
      <PitchFloorBenefits />
      <CTA />
    </main>
  )
}
