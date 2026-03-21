import { AboutHero } from '@/components/about/AboutHero'
import { AboutOverview } from '@/components/about/AboutOverview'
import { WhoShouldAttend } from '@/components/about/WhoShouldAttend'
import { WhyAttend } from '@/components/about/WhyAttend'
import { EventTimeline } from '@/components/about/EventTimeline'
import { Venue } from '@/components/about/Venue'

export const metadata = {
  title: 'About | Innovators Conclave 2026',
  description: 'Where Innovation Meets Impact. Discover the vision, format, and opportunities at India\'s premier youth innovation summit.',
}

export default function AboutPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between w-full">
      <AboutHero />
      <AboutOverview />
      <WhoShouldAttend />
      <WhyAttend />
      <EventTimeline />
      <Venue />
    </main>
  )
}
