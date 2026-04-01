import { SchoolInnovationHero } from '@/components/events/school-innovation/SchoolInnovationHero'
import { SchoolInnovationAbout } from '@/components/events/school-innovation/SchoolInnovationAbout'
import { SchoolInnovationProcess } from '@/components/events/school-innovation/SchoolInnovationProcess'
import { SchoolInnovationAwards } from '@/components/events/school-innovation/SchoolInnovationAwards'
import { SchoolInnovationRules } from '@/components/events/school-innovation/SchoolInnovationRules'
import { CTA } from '@/components/CTA'

export const metadata = {
  title: 'School Innovation Expo & Pitch | Innovators Conclave 2026',
  description: 'A learning-focused program for school students in Classes 6-10, encouraging creative thinking, problem-solving, and confident communication.',
}

export default function SchoolInnovationPage() {
  return (
    <main className="w-full bg-black min-h-screen text-white">
      <SchoolInnovationHero />
      <SchoolInnovationAbout />
      <SchoolInnovationProcess />
      <SchoolInnovationAwards />
      <SchoolInnovationRules />
      <CTA />
    </main>
  )
}
