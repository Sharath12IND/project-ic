import { SpeakersHero } from "@/components/speakers/SpeakersHero"
// import { FeaturedSpeakers } from "@/components/speakers/FeaturedSpeakers"
import { SpeakersGrid } from "@/components/speakers/SpeakersGrid"
import { CTA } from "@/components/CTA"

export default function SpeakersPage() {
  return (
    <main className="min-h-screen bg-surface w-full overflow-hidden">
      <SpeakersHero />
      {/* <FeaturedSpeakers /> */}
      <SpeakersGrid />
      <CTA />
    </main>
  )
}
