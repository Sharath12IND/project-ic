import { HackathonHero } from '@/components/hackathon/HackathonHero'
import { HackathonAbout } from '@/components/hackathon/HackathonAbout'
import { HackathonMetrics } from '@/components/hackathon/HackathonMetrics'
import { HackathonDomains } from '@/components/hackathon/HackathonDomains'
import { HackathonTimeline } from '@/components/hackathon/HackathonTimeline'
import { HackathonEvaluation } from '@/components/hackathon/HackathonEvaluation'
import { CTA } from '@/components/CTA'

export const metadata = {
  title: 'Hackathon | Innovators Conclave 2026',
  description: 'Multi-track hackathons across AI, HealthTech, Climate, Defence, FinTech and more — with expert mentorship and prizes worth ₹1.5 Crores.',
}

export default function HackathonPage() {
  return (
    <main className="w-full bg-black min-h-screen text-white">
      <HackathonHero />
      <HackathonMetrics />
      <HackathonAbout />
      <HackathonDomains />
      <HackathonTimeline />
      <HackathonEvaluation />
      <CTA />
    </main>
  )
}
