import { StrategicDialoguesHero } from '@/components/events/strategic-dialogues/StrategicDialoguesHero'
import { StrategicDialoguesOverview } from '@/components/events/strategic-dialogues/StrategicDialoguesOverview'
import { StrategicDialoguesSessions } from '@/components/events/strategic-dialogues/StrategicDialoguesSessions'
import { StrategicDialoguesValue } from '@/components/events/strategic-dialogues/StrategicDialoguesValue'
import { CTA } from '@/components/CTA'

export const metadata = {
  title: 'Strategic Dialogues | Innovators Conclave 2026',
  description: '6 high-impact panel discussions bringing policymakers, industry leaders, and domain experts together to shape the future of innovation.',
}

export default function StrategicDialoguesPage() {
  return (
    <main className="w-full bg-black min-h-screen text-white">
      <StrategicDialoguesHero />
      <StrategicDialoguesOverview />
      <StrategicDialoguesSessions />
      <StrategicDialoguesValue />
      <CTA />
    </main>
  )
}
