import { Hero } from '@/components/Hero'
import { Stats } from '@/components/Stats'
import { AboutPreview } from '@/components/AboutPreview'
import { WhyAttend } from '@/components/WhyAttend'
import { HackathonPreview } from '@/components/HackathonPreview'

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <div className="bg-white w-full isolate relative">
        <AboutPreview />
      </div>
      <WhyAttend />
      <HackathonPreview />
    </>
  )
}
