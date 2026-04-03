import { RegisterHero } from '@/components/register/RegisterHero'
import { PassCards } from '@/components/register/PassCards'
import { RegisterFAQ } from '@/components/register/RegisterFAQ'

export const metadata = {
  title: 'Register | Innovators Conclave 2026',
  description: 'Choose your pass and register for Innovators Conclave 2026 — Hackathon, Startup, Delegate, School, Visitor, Media, Sponsor, or Exhibition Stalls.',
}

export default function RegisterPage() {
  return (
    <main className="w-full min-h-screen">
      <RegisterHero />
      <PassCards />
      <RegisterFAQ />
    </main>
  )
}
