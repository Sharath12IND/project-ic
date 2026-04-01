import { StartupExpoHero } from '@/components/events/startup-expo/StartupExpoHero'
import { StartupExpoPurpose } from '@/components/events/startup-expo/StartupExpoPurpose'
import { StartupExpoEligibility } from '@/components/events/startup-expo/StartupExpoEligibility'
import { StartupExpoSelection } from '@/components/events/startup-expo/StartupExpoSelection'
import { StartupExpoBenefits } from '@/components/events/startup-expo/StartupExpoBenefits'
import { CTA } from '@/components/CTA'

export const metadata = {
  title: 'Startup Expo | Innovators Conclave 2026',
  description: 'A curated startup showcase platform limited to 20 stalls, providing focused visibility and direct interaction with industry leaders.',
}

export default function StartupExpoPage() {
  return (
    <main className="w-full bg-black min-h-screen text-white">
      <StartupExpoHero />
      <StartupExpoPurpose />
      <StartupExpoEligibility />
      <StartupExpoSelection />
      <StartupExpoBenefits />
      <CTA />
    </main>
  )
}
