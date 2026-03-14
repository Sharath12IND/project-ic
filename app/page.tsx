import { Hero } from '@/components/Hero'
import { Stats } from '@/components/Stats'
import { AboutPreview } from '@/components/AboutPreview'
import { Highlights } from '@/components/Highlights'
import { HackathonPreview } from '@/components/HackathonPreview'
import SpeakersPreview from '@/components/SpeakersPreview'
import PartnersPreview from '@/components/PartnersPreview'
import { CTA } from '@/components/CTA'

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <div className="bg-white w-full isolate relative">
        <AboutPreview />
      </div>
      <Highlights />
      <HackathonPreview />
      <SpeakersPreview />
      <PartnersPreview />
      <CTA />
    </>
  )
}
