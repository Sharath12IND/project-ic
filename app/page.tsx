import { Hero } from '@/components/Hero'
import { Stats } from '@/components/Stats'
import { AboutPreview } from '@/components/AboutPreview'

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <div className="bg-linear-to-b from-[#05050a] to-[#0a0a14] w-full isolate relative">
        <AboutPreview />
      </div>
    </>
  )
}
