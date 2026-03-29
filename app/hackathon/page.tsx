import { HackathonHero } from '@/components/hackathon/HackathonHero'
import { HackathonAbout } from '@/components/hackathon/HackathonAbout'
import { HackathonMetrics } from '@/components/hackathon/HackathonMetrics'
import { HackathonDomains } from '@/components/hackathon/HackathonDomains'
import { HackathonTimeline } from '@/components/hackathon/HackathonTimeline'
import { CTA } from '@/components/CTA'

export default function HackathonPage() {
  return (
    <main className="w-full bg-black min-h-screen text-white">
      <HackathonHero />
      <HackathonMetrics />
      <HackathonAbout />
      <HackathonDomains />
      <HackathonTimeline />
      <CTA />
    </main>
  )
}
